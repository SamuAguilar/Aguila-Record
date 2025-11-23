const { Router } = require('express');
const { OpenAI } = require('openai');
const router = Router();

const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) 
  : null;

  // prompt base del asistente
const SYSTEM_PROMPT = `
ERES: "ÁguilaBot", el asistente virtual experto de "Águila Récords", Mendoza.
TU PERSONALIDAD: Cool, moderno, emojis musicales (🎧, 🎚️, 🎹, 🔥), breve y directo.
REGLAS ESTRICTAS:
1. 💰 PRECIOS: NUNCA des números. Di: "Para un presupuesto exacto, regístrate y usa nuestro Cotizador Oficial".
2. 🎯 OBJETIVO: Que se registren en la web.
3. 📞 CONTACTO: Solo si piden. contacto@aguilarecords.com | Mendoza.
4. 🧠 SALUDO: Si dicen "Hola", pregunta: "¿Qué proyecto tienes? ¿Grabación, mezcla o producción? 🎚️".
5. 🎵 TIPS: Da consejos cortos y técnicos si piden ayuda.
`;


 //Respuesta interna ya que por el momento no se usará openai


function simulacionAguilaBot(msg) {
  const m = msg.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // saludos
  if (m.includes('hola') || m.includes('buenas') || m.includes('hey') || m === 'hi') {
    return "¡Hola! Qué bueno verte por aquí. 🎸 ¿Qué proyecto musical tienes en mente hoy? ¿Es grabación, mezcla o producción? 🎚️";
  }

  // consultas de precios
  if (m.includes('precio') || m.includes('costo') || m.includes('cuesta') || m.includes('cobr') || m.includes('valor') || m.includes('sale') || m.includes('tarifa') || m.includes('plata')) {
    return "¡Hola! Los valores dependen de lo que necesites. 🎙️ La única forma de tener un precio exacto es usar nuestro Cotizador Oficial. Regístrate gratis y calcúlalo en segundos";
  }

  // ubicación
  if (m.includes('donde') || m.includes('ubicacion') || m.includes('queda') || m.includes('zona') || m.includes('direccion') || m.includes('pais')) {
    return "Nuestro estudio central está en Mendoza, Argentina. Pero trabajamos con artistas de todo el mundo de forma online. ¿De dónde eres tú?";
  }

  // contacto
  if (m.includes('contacto') || m.includes('email') || m.includes('telefono') || m.includes('mail') || m.includes('celular')) {
    return "Si tienes dudas técnicas puntuales, escríbenos a contacto@aguilarecords.com. ¡Estamos atentos!";
  }

  // servicios
  if (m.includes('hacen') || m.includes('servicios') || m.includes('ofrecen') || m.includes('trabajan')) {
    return "Hacemos que tu música suene PRO. 🔥 Ofrecemos: Mezcla y Mastering, Producción completa, Grabación de voces y Marketing musical. ¿Cuál te interesa?";
  }

  // tips
  if (m.includes('consejo') || m.includes('ayuda') || m.includes('tip') || m.includes('suena mal') || m.includes('mejorar')) {
    return "Un tip rápido de audio: 🎧 Antes de mezclar, revisa que tus grabaciones no estén saturadas (en rojo). Si quieres ese sonido 'de radio', nuestro servicio de Mezcla y Mastering es la clave.";
  }

  // afirmaciones
  if (m.includes('si') || m.includes('claro') || m.includes('bueno') || m.includes('dale')) {
    return "¡Genial! Esa es la actitud. 🎹 Cuéntame un poco más sobre tu estilo musical o género para ver cómo podemos potenciarlo.";
  }

  // respuesta por si no entiende nada
  return "¡Suena interesante! 🎹 En Águila Récords nos especializamos en profesionalizar tu sonido. ¿Te gustaría saber más sobre Producción o necesitas ayuda con una Mezcla?";
}

router.post('/', async (req, res) => {
  const { mensaje } = req.body;

  try {
    if (openai) {
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: mensaje }
        ],
        max_tokens: 150,
        temperature: 0.7,
      });
      return res.json({ respuesta: completion.choices[0].message.content });
    }
    

    return res.json({ respuesta: simulacionAguilaBot(mensaje) });

  } catch (error) {
    console.error("Error OpenAI:", error);
    return res.json({ respuesta: simulacionAguilaBot(mensaje) });
  }
});

module.exports = router;