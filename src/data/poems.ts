
export interface AdventDay {
  day: number;
  title: string;
  poem: string;
  psNote?: string;
  imageUrl?: string;
}

export interface PolaroidPhoto {
  id: string;
  imageUrl?: string;
  caption: string;
  keepsakeSubtitle?: string;
}

export interface AdventConfig {
  recipientName: string;
  heroSubtitle: string;
  parchmentQuote: string;
  signatureLine: string;
  senderName: string;
  footerText: string;
  polaroids: PolaroidPhoto[];
  days: AdventDay[];
}

export const TOTAL_DAYS = 31;

// Fotografías de Liseny para los marcos Polaroid
export const DEFAULT_POLAROIDS: PolaroidPhoto[] = [
  {
    id: 'p1',
    imageUrl: '/Calendario-de-Adviento/assets/aistudio/fffff_9c826690.jpeg',
    caption: 'Tan hermosa ♡',
  },
  {
    id: 'p2',
    imageUrl: '/Calendario-de-Adviento/assets/aistudio/nnn_67af29ae.jpeg',
    caption: 'Siempre linda ♡',
  },
  {
    id: 'p3',
    caption: 'Liseny Valentina ♡',
    keepsakeSubtitle: 'Mi razón favorita',
  },
  {
    id: 'p4',
    imageUrl: '/Calendario-de-Adviento/assets/aistudio/WhatsApp_Image_2026-12-01_at_9.56.19_PM_158960d1.jpeg',
    caption: 'Esos ojitos ♡',
  },
  {
    id: 'p5',
    imageUrl: '/Calendario-de-Adviento/assets/aistudio/WhatsApp_Image_2026-12-01_at_9.56.18_PM_0fbe50f6.jpeg',
    caption: 'Mi sonrisa favorita',
  },
  {
    id: 'p6',
    caption: 'Nuestro diciembre ♡',
    keepsakeSubtitle: 'Damir & Liseny',
  },
];

export const DEFAULT_DAYS: AdventDay[] = [
  {
    day: 1,
    title: 'Donde comienza diciembre',
    poem: `Llegó diciembre con sus luces encendidas,
y yo solo pensé en tu sonrisa.
Hay calendarios que cuentan los días,
el mío cuenta las veces que me haces feliz.

Que cada mañana te encuentre contenta,
y que nunca te falte un motivo para brillar.`,
  },
  {
    day: 2,
    title: 'Tu manera de existir',
    poem: `No sé qué tiene tu forma de mirar,
que hasta los días grises saben cambiar.
No haces ruido para ser extraordinaria;
te basta ser tú, así de sencilla.

Y si alguna vez dudas de lo bonita que eres,
déjame recordártelo con paciencia.`,
  },
  {
    day: 3,
    title: 'Un lugar tranquilo',
    poem: `Si el mundo se vuelve demasiado grande,
quisiera ser un rincón donde descanses.
Un lugar sin prisas ni preguntas,
donde tu risa se sienta segura.

No prometo días perfectos,
pero sí cariño en los días difíciles.`,
  },
  {
    day: 4,
    title: 'Tu sonrisa',
    poem: `Tu sonrisa tiene algo de diciembre:
enciende las ventanas, calienta la casa.
Y aunque la noche se vista de invierno,
contigo siempre encuentro primavera.

Ojalá la vida te dé tantas alegrías
como las que regalas sin darte cuenta.`,
  },
  {
    day: 5,
    title: 'Casualidad bonita',
    poem: `De todas las vueltas que da la vida,
qué bonita fue la que me acercó a ti.
No estaba escrito en ninguna estrella,
pero hoy agradezco que sucediera así.

Hay encuentros que pasan de largo;
el tuyo se quedó viviendo en mi corazón.`,
  },
  {
    day: 6,
    title: 'Si pudiera regalarte algo',
    poem: `Te regalaría mañanas sin preocupaciones,
tardes llenas de canciones,
un cielo despejado cuando tengas miedo
y mil abrazos para los días de cansancio.

Pero como no puedo envolver todo eso,
te regalo estas palabras y mi cariño.`,
  },
  {
    day: 7,
    title: 'Tu nombre',
    poem: `Hay nombres que uno pronuncia deprisa,
y hay nombres que merecen una pausa.
El tuyo me nace con una sonrisa,
como una canción que nunca se acaba.

Qué bonito es tenerte presente,
incluso cuando estás lejos de aquí.`,
  },
  {
    day: 8,
    title: 'La calma',
    poem: `No necesito fuegos artificiales
para saber que algo es especial.
A veces basta una charla contigo,
un mensaje tuyo, un momento normal.

Porque hasta lo más sencillo
se vuelve recuerdo cuando estás tú.`,
  },
  {
    day: 9,
    title: 'Mi deseo',
    poem: `Si hoy pudiera pedirle algo al cielo,
no pediría tesoros ni fama.
Pediría que la vida te trate bonito,
que cuide tus sueños y alivie tus cargas.

Y que nunca olvides, ni por un instante,
lo mucho que mereces ser feliz.`,
  },
  {
    day: 10,
    title: 'En tus ojos',
    poem: `En tus ojos cabe un cielo sereno,
de esos que invitan a quedarse mirando.
No porque escondan todos los secretos,
sino porque dicen mucho sin hablar.

Y yo, que no soy dueño de las palabras,
a veces me quedo sin ninguna al verte.`,
  },
  {
    day: 11,
    title: 'Pequeñas cosas',
    poem: `Me gustan las cosas pequeñas:
tu risa, tus ocurrencias, tu voz,
la forma en que haces especial un instante
sin proponértelo siquiera.

Quizá el amor también sea eso:
aprender a guardar lo cotidiano como un tesoro.`,
  },
  {
    day: 12,
    title: 'Una promesa sencilla',
    poem: `No te prometo bajar las estrellas,
ni detener el tiempo a nuestro favor.
Te prometo escucharte con calma,
respetar tus silencios y cuidar tu ilusión.

Que mis palabras no sean solo bonitas:
que mis actos sepan hablar de amor.`,
  },
  {
    day: 13,
    title: 'Primavera en invierno',
    poem: `Afuera puede hacer frío,
puede llover sobre la ciudad;
pero cuando pienso en tu alegría,
algo dentro de mí vuelve a florecer.

Tienes esa rara belleza
que convierte cualquier estación en primavera.`,
  },
  {
    day: 14,
    title: 'A la distancia',
    poem: `Si hoy no puedo estar cerca,
que estas líneas lleguen por mí.
Que te acompañen un ratito,
como una mano que te hace sonreír.

La distancia mide los caminos,
pero no sabe medir el cariño.`,
  },
  {
    day: 15,
    title: 'Tu luz',
    poem: `No tienes que iluminarlo todo,
ni ser fuerte a cada momento.
También mereces descansar,
tener dudas y hablar de lo que sientes.

Para mí eres bonita en cada versión:
cuando ríes, cuando sueñas y cuando simplemente eres.`,
  },
  {
    day: 16,
    title: 'Lo que admiro',
    poem: `Admiro tu manera de seguir,
la fuerza que quizá no notas,
tus pequeños gestos de bondad
y esa luz que llevas sin anunciarla.

Ojalá pudieras mirarte un instante
con los ojos llenos de cariño con que te miro.`,
  },
  {
    day: 17,
    title: 'Una canción',
    poem: `Si pudiera escribirte una canción,
tendría acordes de tardes tranquilas,
un estribillo hecho con tu risa
y una melodía que dijera: qué suerte la mía.

No sería la canción más famosa,
pero sí la que escucharía con más cariño.`,
  },
  {
    day: 18,
    title: 'Tu abrazo',
    poem: `Hay abrazos que duran unos segundos
y se quedan viviendo todo el día.
El tuyo sería mi pausa favorita,
mi manera más bonita de volver a la calma.

Si alguna vez el mundo pesa demasiado,
ojalá encuentres en mis brazos un poquito de paz.`,
  },
  {
    day: 19,
    title: 'Sin prisa',
    poem: `No quiero apresurar los momentos,
ni pedirle al mañana que llegue antes.
Prefiero descubrirte poco a poco,
con conversaciones y detalles sinceros.

Lo bonito no necesita correr;
a veces florece mejor cuando se cuida.`,
  },
  {
    day: 20,
    title: 'Tu belleza',
    poem: `Eres bonita, sí, y mucho,
pero no termina ahí lo que veo.
También está tu forma de sentir,
tu manera de pensar y tus sueños.

La belleza que más me conmueve
es la que nace de todo lo que eres.`,
  },
  {
    day: 21,
    title: 'En mis pensamientos',
    poem: `A veces apareces sin aviso,
entre una tarea y cualquier canción.
Y de pronto el día tiene otro color,
porque tu recuerdo visita mi corazón.

No sé cómo lo consigues,
pero haces más amable hasta la rutina.`,
  },
  {
    day: 22,
    title: 'Lo que deseo para ti',
    poem: `Que nunca te falten motivos para reír,
personas que te quieran con sinceridad,
sueños que te emocionen al despertar
y valor para ir detrás de ellos.

Que la vida te sorprenda bonito,
hoy, mañana y en cada nuevo diciembre.`,
  },
  {
    day: 23,
    title: 'Una estrella',
    poem: `Si esta noche miras hacia el cielo,
imagina una estrella guardando un deseo:
que tus pasos encuentren caminos buenos
y tu corazón conserve sus sueños.

Yo miraré la misma noche
agradeciendo que existas en mi historia.`,
  },
  {
    day: 24,
    title: 'Navidad contigo',
    poem: `Entre luces, regalos y canciones,
hay algo que quisiera celebrar:
la alegría de coincidir contigo
y tener tantas razones para admirarte.

Que esta Navidad te abrace bonito;
mi regalo es desearte toda la felicidad del mundo.`,
  },
  {
    day: 25,
    title: 'Después de la magia',
    poem: `Cuando se apaguen las luces navideñas
y vuelva la rutina a su lugar,
seguirá aquí este cariño sincero,
sin necesitar adornos para brillar.

Porque lo especial no dura una noche:
se demuestra también en los días normales.`,
  },
  {
    day: 26,
    title: 'Un pensamiento bonito',
    poem: `Ojalá hoy te suceda algo hermoso,
algo pequeño que te haga detenerte
y pensar que la vida, a pesar de todo,
todavía guarda sorpresas dulces.

Y si ese momento llega, sonríe:
tu felicidad también alegra mi día.`,
  },
  {
    day: 27,
    title: 'Tu voz',
    poem: `Tu voz podría ser el fondo
de una tarde que no quisiera terminar.
Tiene algo que vuelve cercano lo lejano
y sencillo lo que parecía complicado.

Hay sonidos que se olvidan pronto;
el tuyo siempre quisiera volver a escucharlo.`,
  },
  {
    day: 28,
    title: 'Elegirte en lo sencillo',
    poem: `No hacen falta grandes escenarios,
ni promesas escritas en el mar.
Me basta compartir una charla,
reír por cualquier tontería y caminar.

En lo sencillo también se encuentra
una de las formas más bonitas de querer.`,
  },
  {
    day: 29,
    title: 'Gracias',
    poem: `Gracias por cada instante compartido,
por las sonrisas que llegaron sin planear,
por las palabras que hicieron bien
y por ser alguien tan especial.

Quizá no te lo diga todos los días,
pero hay muchas cosas tuyas que agradezco.`,
  },
  {
    day: 30,
    title: 'Lo que viene',
    poem: `Mañana el calendario cambia de página,
pero no se termina lo que quiero expresar.
Aún quedan canciones por compartir,
risas por descubrir y mucho por conversar.

Que vengan días nuevos y bonitos;
ojalá nos encuentren con el corazón contento.`,
  },
  {
    day: 31,
    title: 'Mi último regalo',
    poem: `Treinta y un días caben en estas páginas,
pero no alcanzan para decirlo todo.
Si cada verso pudiera darte un abrazo,
hoy tendrías los brazos llenos de cariño.

Gracias por inspirar tanta ternura.
Que el año que llega te regale motivos para sonreír.
Y que nunca dudes de algo:
eres una persona muy especial para mí.`,
  },
];

export const DEFAULT_CONFIG: AdventConfig = {
  recipientName: 'Liseny Valentina',
  heroSubtitle:
    'Este diciembre no quiero contar los días que pasan, sino regalarte 31 razones para sonreír: un verso cada mañana, escrito solo para ti.',
  parchmentQuote: 'Gracias por existir,\npor hacerme feliz,\ny por ser mi todo.\n\nTe amo ♡',
  signatureLine: 'Con todo mi amor,',
  senderName: 'Damir',
  footerText: 'Diciembre, escrito con todo mi amor',
  polaroids: DEFAULT_POLAROIDS,
  days: DEFAULT_DAYS,
};

export function getDecemberUnlockStatus(now: Date = new Date()): {
  isDecember: boolean;
  maxUnlockedDay: number;
  currentDayOfMonth: number;
} {
  const month = now.getMonth();
  const date = now.getDate();

  if (month === 11) {
    return {
      isDecember: true,
      maxUnlockedDay: Math.min(TOTAL_DAYS, Math.max(1, date)),
      currentDayOfMonth: date,
    };
  }

  return {
    isDecember: false,
    maxUnlockedDay: 0,
    currentDayOfMonth: date,
  };
}

export function getCountdownToEndOfYear(now: Date = new Date()): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  targetLabel: string;
  isNewYearEveComplete: boolean;
} {
  const year = now.getFullYear();
  const isBeforeOrOnChristmas = now.getMonth() === 11 && now.getDate() <= 24;
  const target = isBeforeOrOnChristmas
    ? new Date(year, 11, 25, 0, 0, 0)
    : new Date(year + 1, 0, 1, 0, 0, 0);
  const targetLabel = isBeforeOrOnChristmas
    ? 'para nuestra Navidad ♡'
    : 'para nuestro Año Nuevo ♡';

  if (now.getMonth() === 0 && now.getDate() === 1) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      targetLabel: '¡Feliz Año Nuevo contigo! ♡',
      isNewYearEveComplete: true,
    };
  }

  const diffMs = Math.max(0, target.getTime() - now.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    targetLabel,
    isNewYearEveComplete: false,
  };
}
