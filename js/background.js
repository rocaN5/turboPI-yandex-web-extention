chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
	if (msg?.type !== "tpi:marketFetch") return;

	(async () => {
		try {
			const stored = await chrome.storage.local.get("tpi_tokens");
			const sk = stored?.tpi_tokens?.old;

			if (!msg.noSk && !sk) {
				sendResponse({
					ok: false,
					error: "tpi_tokens.old не найден. Открой и обнови любую страницу logistics.market.yandex.ru",
				});
				return;
			}

			const headers = {
				accept: "*/*",
				...(msg.headers || {}),
			};
			if (msg.body) headers["content-type"] = "application/json";
			if (!msg.noSk && sk) headers.sk = sk;

			const resp = await fetch(msg.url, {
				method: msg.method || "GET",
				headers,
				body: msg.body ? JSON.stringify(msg.body) : undefined,
				credentials: "include",
			});

			if (!resp.ok) {
				const text = await resp.text();
				sendResponse({
					ok: false,
					status: resp.status,
					error: text.slice(0, 500) || `HTTP ${resp.status}`,
				});
				return;
			}

			if (msg.binary) {
				const buf = await resp.arrayBuffer();
				const bytes = new Uint8Array(buf);
				let binary = "";
				for (let i = 0; i < bytes.byteLength; i++) {
					binary += String.fromCharCode(bytes[i]);
				}
				sendResponse({
					ok: true,
					status: resp.status,
					data: btoa(binary),
				});
				return;
			}

			const text = await resp.text();
			let data = null;
			try {
				data = JSON.parse(text);
			} catch {}

			sendResponse({
				ok: true,
				status: resp.status,
				data,
				raw: data ? undefined : text.slice(0, 1000),
			});
		} catch (e) {
			sendResponse({ ok: false, error: String(e) });
		}
	})();

	return true;
});
