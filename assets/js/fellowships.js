document.addEventListener("DOMContentLoaded", function () {

    const mapContainer = document.getElementById("fellowship-map");
    if (!mapContainer) return;

    const map = L.map("fellowship-map", {zoomSnap: 0.25});

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        noWrap: true
    }).addTo(map);

    const fellowships = [

        {
            coords: [13.0056, 77.5809],
            cc: "in", label: "IIHS, Bangalore", year: "", side: "I",
            title: "Urban Fellowship Award",
            text: `
                <b>Indian Institute for Human Settlements (IIHS)</b><br>
                Bangalore, India<br>
                2018–2019<br><br>
                Urban governance, planning, ecology and infrastructure.
            `
        },

        {
            coords: [28.5402, 77.1662],
            cc: "in", label: "JNU, New Delhi", year: "", side: "I",
            title: "UGC Junior and Senior Research Fellowship",
            text: `
                <b>Government of India</b><br>
                New Delhi, India<br>
                2021–2025<br><br>
                Doctoral research on spatial justice and urban green infrastructure.
            `
        },

        {
            coords: [50.7794, 6.0659],
            cc: "de", label: "RWTH Aachen University", year: "", side: "E",
            title: "IGCS Fellowship – Regenerative Urban Futures",
            text: `
                <b>RWTH Aachen University</b><br>
                Aachen, Germany<br>
                2024<br>
                Fellowship (€2,000)<br><br>
                Regenerative urban futures and sustainability transitions.
            `
        },

        {
            coords: [52.0054, 4.3696],
            cc: "nl", label: "TU Delft", year: "", side: "E",
            title: "Planning and Design for the Just City",
            text: `
                <b>TU Delft</b><br>
                Delft, Netherlands<br>
                2024<br>
                Scholarship (€500)<br><br>
                Spatial justice, planning, governance and urban design.
            `
        },

        {
            coords: [48.2131, 16.3606],
            cc: "at", label: "University of Vienna", year: "", side: "E",
            title: "Urban Space in Tension Between Financialisation and the Right to the City",
            text: `
                <b>Vienna Doctoral School of Social Sciences</b><br>
                Vienna, Austria<br>
                2025<br>
                Travel Grant (€800)<br><br>
                Financialisation, housing and Right to the City.
            `
        },

        {
            coords: [52.3645, 4.9120],
            cc: "nl", label: "University of Amsterdam", year: "", side: "E",
            title: "Amsterdam Complexity School on Climate Change",
            text: `
                <b>University of Amsterdam</b><br>
                Amsterdam, Netherlands<br>
                2026<br>
                Travel Grant (€800)<br><br>
                Complexity science and interdisciplinary climate governance.
            `
        },

        {
            coords: [52.0848, 5.1700],
            cc: "nl", label: "Utrecht University", year: "", side: "E",
            title: "Futuring for Sustainability",
            text: `
                <b>Urban Futures Studio, Utrecht University</b><br>
                Utrecht, Netherlands<br>
                2026<br>
                Scholarship (€2,000)<br><br>
                Futures thinking and sustainability transitions.
            `
        },

        {
            coords: [50.9305, 5.3375],
            cc: "be", label: "Hasselt University", year: "", side: "E",
            title: "Reworlding Spring School",
            text: `
                <b>Hasselt University</b><br>
                Hasselt, Belgium<br>
                2026<br><br>
                Institutions, governance and socio-environmental transitions.
            `
        },

        {
            coords: [48.8543, 2.3285],
            cc: "fr", label: "Sciences Po", year: "", side: "E",
            title: "Inequality and the Environment Symposium",
            text: `
                <b>Sciences Po</b><br>
                Paris, France<br>
                2026<br>
                Travel and Accommodation Grant (€1,150)<br><br>
                Environmental inequality, measurement and policy incidence.
            `
        }

    ];

    // overlay for callout labels and leader lines
    const pane = map.getContainer();
    const overlay = document.createElement("div");
    overlay.style.cssText = "position:absolute;inset:0;pointer-events:none;z-index:650;";
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("style", "position:absolute;inset:0;width:100%;height:100%;");
    overlay.appendChild(svg);
    pane.appendChild(overlay);

    // fade the callouts while a details popup is open so they never sit on top of it
    map.on("popupopen", function () { overlay.style.visibility = "hidden"; });
    map.on("popupclose", function () { overlay.style.visibility = "visible"; });

    const group = new L.featureGroup();
    const items = [];

    fellowships.forEach(function (f, i) {
        const dot = L.divIcon({
            className: "",
            html: '<div style="width:14px;height:14px;border-radius:50%;background:#e8703a;border:1px solid #222;color:#111;font:bold 8px/14px sans-serif;text-align:center;">' + (i + 1) + '</div>',
            iconSize: [16, 16], iconAnchor: [8, 8]
        });
        const marker = L.marker(f.coords, {icon: dot}).addTo(map)
            .bindPopup('<div style="max-width:320px;"><h3 style="margin-top:0;margin-bottom:8px;">' + (i + 1) + ". " + f.title + "</h3>" + f.text + "</div>");
        group.addLayer(marker);

        const label = document.createElement("div");
        label.style.cssText = "position:absolute;pointer-events:auto;cursor:pointer;display:flex;align-items:center;gap:5px;" +
            "color:#111;border-bottom:1.5px solid #222;padding:0 3px 1px;font:bold 10.5px/15px 'Courier New',Courier,monospace;" +
            "white-space:nowrap;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 3px #fff;";
        label.innerHTML = '<img src="https://flagcdn.com/w40/' + f.cc + '.png" alt="' + f.cc + '" style="width:18px;height:12px;object-fit:cover;border:1px solid #888;">' +
            "<span>" + f.label + "</span>";
        label.addEventListener("click", function (e) { e.stopPropagation(); marker.openPopup(); });
        overlay.appendChild(label);

        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("stroke", "#222");
        line.setAttribute("stroke-width", "1");
        line.setAttribute("stroke-dasharray", "4 3");
        line.setAttribute("stroke-opacity", "1");
        svg.appendChild(line);

        f.num = i + 1;
        items.push({f: f, label: label, line: line});
    });

    function layout() {
        const size = map.getSize();
        items.forEach(function (it) {
            it.pt = map.latLngToContainerPoint(it.f.coords);
            it.vis = it.pt.x > 0 && it.pt.y > 0 && it.pt.x < size.x && it.pt.y < size.y;
            it.label.style.display = it.vis ? "flex" : "none";
            it.line.style.display = it.vis ? "" : "none";
        });
        ["L", "R"].forEach(function (side) {
            const col = items.filter(function (it) { return it.f.side === side && it.vis; });
            if (!col.length) return;
            col.sort(function (a, b) { return a.pt.y - b.pt.y; });
            const gap = 25, total = col.length * gap;
            const mid = col.reduce(function (t, it) { return t + it.pt.y; }, 0) / col.length;
            const y0 = Math.max(10, Math.min(size.y - total - 10, mid - total / 2));
            col.forEach(function (it, k) {
                const y = y0 + k * gap, w = it.label.offsetWidth;
                const x = side === "L" ? 10 : size.x - w - 10;
                it.label.style.left = x + "px";
                it.label.style.top = y + "px";
                setLine(it, side === "L" ? x + w : x, y + it.label.offsetHeight);
            });
        });
        layoutEurope(size);
        items.filter(function (it) { return it.f.side === "I" && it.vis; }).forEach(function (it) {
            const w = it.label.offsetWidth, h = it.label.offsetHeight;
            const x = Math.max(10, it.pt.x - 55 - w);
            const y = Math.max(10, it.pt.y - h - 8);
            it.label.style.left = x + "px";
            it.label.style.top = y + "px";
            setLine(it, x + w, y + h);
        });
        items.filter(function (it) { return it.f.side === "T" && it.vis; }).forEach(function (it) {
            const w = it.label.offsetWidth;
            const x = Math.max(10, Math.min(size.x - w - 10, it.pt.x - w / 2));
            const y = Math.max(10, it.pt.y - 110);
            it.label.style.left = x + "px";
            it.label.style.top = y + "px";
            setLine(it, it.pt.x < x + w / 2 ? x : x + w, y + it.label.offsetHeight);
        });
    }

    // where each European label sits around the cluster: [dx, dy, direction]
    const around = {
        6: [-30, -100, "L"], 7: [30, -100, "R"],
        4: [-70, -62, "L"], 8: [70, -62, "R"],
        5: [95, -24, "R"],
        9: [-70, 28, "L"], 3: [15, 80, "R"]
    };

    function layoutEurope(size) {
        const eu = items.filter(function (it) { return it.f.side === "E" && it.vis; });
        if (!eu.length) return;
        const core = eu.filter(function (it) { return it.f.num !== 5; });
        const base = core.length ? core : eu;
        const cx = base.reduce(function (t, it) { return t + it.pt.x; }, 0) / base.length;
        const cy = base.reduce(function (t, it) { return t + it.pt.y; }, 0) / base.length;
        const r = Math.max.apply(null, base.map(function (it) { return Math.hypot(it.pt.x - cx, it.pt.y - cy); }));
        eu.forEach(function (it) {
            const o = around[it.f.num];
            const sx = o[0] < 0 ? -1 : 1, sy = o[1] < 0 ? -1 : 1;
            const h = it.label.offsetHeight, w = it.label.offsetWidth;
            const ax = cx + o[0] + sx * r * 0.9;
            const ay = cy + o[1] + sy * r * 0.6;
            let x = o[2] === "L" ? ax - w : ax;
            x = Math.max(10, Math.min(size.x - w - 10, x));
            const y = Math.max(10, Math.min(size.y - h - 10, ay - h));
            it.label.style.left = x + "px";
            it.label.style.top = y + "px";
            setLine(it, o[2] === "L" ? x + w : x, y + h);
        });
    }

    function setLine(it, x1, y1) {
        it.line.setAttribute("x1", x1);
        it.line.setAttribute("y1", y1);
        // stop at the rim of the numbered dot instead of its centre
        const dx = it.pt.x - x1, dy = it.pt.y - y1, d = Math.hypot(dx, dy) || 1;
        const rim = Math.min(8, d);
        it.line.setAttribute("x2", it.pt.x - dx / d * rim);
        it.line.setAttribute("y2", it.pt.y - dy / d * rim);
    }

    const pad = {paddingTopLeft: [210, 150], paddingBottomRight: [50, 30]};
    const worldBounds = group.getBounds();
    const worldView = function () { map.fitBounds(worldBounds, pad); };
    worldView();
    map.setMinZoom(map.getZoom());
    map.setMaxBounds(map.getBounds().pad(0.05));
    map.on("move zoom resize", layout);
    layout();

    const views = {
        "World": worldView,
        "Europe": function () { map.fitBounds([[47.8, 1.5], [53.0, 17]], pad); },
        "India": function () { map.fitBounds([[12, 76], [29.5, 78.5]], pad); }
    };
    const ctrl = L.control({position: "topright"});
    ctrl.onAdd = function () {
        const div = L.DomUtil.create("div", "leaflet-bar");
        Object.keys(views).forEach(function (name) {
            const a = L.DomUtil.create("a", "", div);
            a.href = "#";
            a.textContent = name;
            a.style.cssText = "width:auto;padding:0 10px;background:#fff;color:#333;";
            L.DomEvent.on(a, "click", function (e) { L.DomEvent.preventDefault(e); views[name](); });
        });
        L.DomEvent.disableClickPropagation(div);
        return div;
    };
    ctrl.addTo(map);
});
