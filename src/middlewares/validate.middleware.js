//Middleware -> se ejecuta ANTES del controller
//Recibe un esquema de Zod y QUÉ parte del req revisar: "body" (por defecto) o "params"

export const validate = (schema, source = "body") => (req, res, next) => {
    const result = schema.safeParse(req[source]);

    //Si los datos no cumplen el esquema, cortamos acá con 400
    if (!result.success) {
        const errors = result.error.issues.map((issue) =>
            issue.path.length > 0 ? `${issue.path.join(".")}: ${issue.message}` : issue.message
        );
        return res.status(400).json({ error: "Datos inválidos.", details: errors });
    }

    //En el body nos quedamos con los datos ya limpios
    if (source === "body") {
        req.body = result.data;
    }

    next();
};