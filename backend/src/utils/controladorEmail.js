
const nodemailer = require('nodemailer');

// Configuración de Nodemailer
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
    tls: {
        rejectUnauthorized: false
    }
});

// Verifica conexión al iniciar
transporter.verify().then(() => {
    console.log('Servicio de correo listo');
}).catch((err) => {
    console.error('Error configurando correo:', err);
});


const enviarCorreoVerificacion = async (email, nombre, token) => {
    const URL_FRONTEND = process.env.FRONTEND_URL || 'http://localhost:5173';
    const linkVerificacion = `${URL_FRONTEND}/verificar-cuenta/${token}`;
    
    try {
        await transporter.sendMail({
            from: `"Águila Récords" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: '✅ Activa tu Cuenta en Águila Récords',
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
                    <h2 style="color: #F59E0B;">¡Hola, ${nombre}!</h2>
                    <p>Gracias por registrarte. Haz clic en el siguiente botón para activar tu cuenta:</p>
                    <a href="${linkVerificacion}" style="display: inline-block; padding: 12px 24px; margin: 20px 0; background-color: #F59E0B; color: #000; text-decoration: none; border-radius: 6px; font-weight: bold;">Verificar mi Correo</a>
                    <p>O copia este enlace: <br>${linkVerificacion}</p>
                </div>
            `,
        });
        console.log(`Correo de verificación enviado a: ${email}`);
    } catch (error) {
        console.error('FALLO al enviar correo de verificación:', error);
    }
};

const enviarCorreoRecuperacion = async (email, nombre, token) => {
    const URL_FRONTEND = process.env.FRONTEND_URL || 'http://localhost:5173';
    const linkRecuperacion = `${URL_FRONTEND}/restablecer-contrasena/${token}`;

    try {
        await transporter.sendMail({
            from: `"Águila Récords" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: '🔑 Recuperación de Contraseña',
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
                    <h2 style="color: #F59E0B;">Restablecer Contraseña</h2>
                    <p>Hola ${nombre}, recibimos una solicitud para cambiar tu contraseña.</p>
                    <a href="${linkRecuperacion}" style="display: inline-block; padding: 12px 24px; margin: 20px 0; background-color: #F59E0B; color: #000; text-decoration: none; border-radius: 6px; font-weight: bold;">Cambiar Contraseña</a>
                    <p>Este enlace expira en 1 hora.</p>
                </div>
            `,
        });
        console.log(`Correo de recuperación enviado a: ${email}`);
    } catch (error) {
        console.error('FALLO al enviar correo de recuperación:', error);
    }
};

module.exports = {
    enviarCorreoVerificacion,
    enviarCorreoRecuperacion,
};