export const ok = (res, data, message = "Request successful") =>
    res.status(200).json({ success: true, message, data });

export const created = (res, data, message = "Resource created") =>
    res.status(201).json({ success: true, message, data });

export const noContent = (res) => res.status(204).send();

export const fail = (res, status, message, errors) =>
    res.status(status).json({
        success: false,
        message,
        ...(errors ? { errors } : {}),
    });
