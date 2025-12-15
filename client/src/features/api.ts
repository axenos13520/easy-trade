export interface ApiRequest {
    endpoint: string;
    method: "GET" | "POST" | "DELETE" | "PUT";
    params?: { [key: string]: string | number };
    body?: object;
    headers?: object;
}

export async function sendRequest(req: ApiRequest) {
    let url = "http://localhost:3000/";
    let method = "GET";
    let body = undefined;
    let headers = {
        "Content-Type": "text/xml; charset=utf-8",
    };

    url += req.endpoint;

    const urlParams = [];

    for (let key in req.params) urlParams.push(`${key}=${req.params[key]}`);

    if (urlParams.length > 0) url += `?${urlParams.join("&")}`;

    headers["Content-Type"] = "application/json";
    headers = { ...headers, ...req.headers };

    method = req.method;
    body = req.body;

    const resp = await fetch(url, {
        method: method,
        headers: headers,
        body: body === undefined ? undefined : JSON.stringify(body),
        credentials: "include",
    });

    const text = await resp.text();

    try {
        return JSON.parse(text);
    } catch {
        return {};
    }
}
