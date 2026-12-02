import 'dotenv/config';
import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

type AllowedImageSize = '1K' | '2K' | '4K';
type AllowedAspectRatio = '1:1' | '3:4' | '4:3' | '16:9';

const ALLOWED_IMAGE_SIZES = new Set<AllowedImageSize>(['1K', '2K', '4K']);
const ALLOWED_ASPECT_RATIOS = new Set<AllowedAspectRatio>(['1:1', '3:4', '4:3', '16:9']);

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '4mb' }));

  app.post('/api/generate-image', async (req: Request, res: Response) => {
    try {
      const { prompt, imageSize = '1K', aspectRatio = '4:3', dayNumber, poemTitle } = req.body ?? {};

      if (typeof prompt !== 'string' || !prompt.trim()) {
        res.status(400).json({ error: 'Escribe una descripción para generar la postal romántica.' });
        return;
      }

      const cleanSize: AllowedImageSize = ALLOWED_IMAGE_SIZES.has(imageSize) ? imageSize : '1K';
      const cleanRatio: AllowedAspectRatio = ALLOWED_ASPECT_RATIOS.has(aspectRatio) ? aspectRatio : '4:3';

      const ai = getGeminiClient();
      if (!ai) {
        res.status(400).json({
          error:
            'No hay una clave de API configurada en Settings > Secrets. Puedes seguir personalizando tus 24 poemas o agregar una clave con facturación habilitada para generar postales.',
        });
        return;
      }

      const dayContext =
        typeof dayNumber === 'number' && dayNumber >= 1 && dayNumber <= 24
          ? `Christmas Advent Day ${dayNumber}${typeof poemTitle === 'string' && poemTitle.trim() ? ` inspired by "${poemTitle.trim()}"` : ''}. `
          : '';

      const enrichedPrompt = `${dayContext}Romantic cozy winter holiday illustration: ${prompt.trim()}. Warm candlelight, soft snow, deep crimson velvet ribbons, golden fairy lights, storybook romantic atmosphere, no text or watermarks.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: {
          parts: [{ text: enrichedPrompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: cleanRatio,
            imageSize: cleanSize,
          },
        },
      });

      const parts = response.candidates?.[0]?.content?.parts ?? [];
      let imageDataUrl: string | null = null;
      let captionText = '';

      for (const part of parts) {
        if (part.inlineData?.data) {
          const mimeType = part.inlineData.mimeType || 'image/png';
          imageDataUrl = `data:${mimeType};base64,${part.inlineData.data}`;
        } else if (part.text) {
          captionText += part.text;
        }
      }

      if (!imageDataUrl) {
        res.status(502).json({
          error: 'El modelo no devolvió una imagen. Intenta describir la escena con más detalle.',
        });
        return;
      }

      res.json({
        imageUrl: imageDataUrl,
        imageSize: cleanSize,
        aspectRatio: cleanRatio,
        caption: captionText.trim() || undefined,
      });
    } catch (error: unknown) {
      const errObj = error as { status?: number; message?: string };
      const status = typeof errObj?.status === 'number' ? errObj.status : 500;
      const rawMessage = errObj?.message || 'Error inesperado al generar la postal navideña.';

      if (status === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error:
            'El modelo gemini-3-pro-image-preview requiere una clave de API de nivel pago con cuota activa. Puedes seleccionarla en Settings > Secrets.',
        });
        return;
      }

      if (status === 400 || status === 403 || rawMessage.includes('API_KEY_INVALID') || rawMessage.includes('PERMISSION_DENIED')) {
        res.status(status).json({
          error:
            'La clave de API actual no tiene permisos o no es válida para este modelo. Verifica tu clave en Settings > Secrets.',
        });
        return;
      }

      res.status(status).json({ error: rawMessage });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Advent Calendar server running at http://localhost:${PORT}`);
  });
}

startServer();
