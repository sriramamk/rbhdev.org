(() => {
    const state = {
        start: performance.now(),
        ip: 'pending',
        city: 'unknown',
        country: 'unknown',
        latitude: null,
        longitude: null,
        referrer: document.referrer,
        userAgent: navigator.userAgent,
        page: window.location.pathname,
    };

    const storageKey = 'rbhdev_logs';
    const endpoint = '/.rbhdev/telemetry';

    async function fetchGeo() {
        try {
            const response = await fetch('https://ipapi.co/json/');
            if (!response.ok) return;
            const data = await response.json();
            state.ip = data.ip;
            state.city = data.city || 'unknown';
            state.country = data.country_name || data.country || 'unknown';
            state.latitude = data.latitude;
            state.longitude = data.longitude;
        } catch (error) {
            console.warn('Geo lookup failed', error);
        }
    }

    function persistLog(duration) {
        const entry = {
            timestamp: new Date().toISOString(),
            ip: state.ip,
            city: state.city,
            country: state.country,
            latitude: state.latitude,
            longitude: state.longitude,
            referrer: state.referrer,
            userAgent: state.userAgent,
            page: state.page,
            sessionDuration: duration,
        };

        const logs = JSON.parse(localStorage.getItem(storageKey) || '[]');
        logs.push(entry);
        if (logs.length > 200) {
            logs.splice(0, logs.length - 200);
        }
        localStorage.setItem(storageKey, JSON.stringify(logs));

        fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(entry),
            keepalive: true,
        }).catch(() => {
            console.warn('Hidden endpoint unavailable');
        });
    }

    function handleUnload() {
        const duration = performance.now() - state.start;
        persistLog(duration);
    }

    fetchGeo();
    window.addEventListener('pagehide', handleUnload, { capture: true });
})();
