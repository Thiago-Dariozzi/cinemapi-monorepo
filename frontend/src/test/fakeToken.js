const encode = (value) => btoa(JSON.stringify(value)).replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");

export const fakeToken = ({ role, name = "Usuario", email = "usuario@cine.test", expiresInSeconds = 3600 }) => {
    const payload = { sub: "u1", name, email, role, exp: Math.floor(Date.now() / 1000) + expiresInSeconds };
    return `${encode({ alg: "HS256", typ: "JWT" })}.${encode(payload)}.firma`;
};
