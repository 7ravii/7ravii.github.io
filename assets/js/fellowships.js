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
            cc: "in", label: "Urban Fellowship, IIHS", year: "2018–19", side: "R",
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
            cc: "in", label: "UGC JRF / SRF", year: "2021–25", side: "R",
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
            cc: "de", label: "IGCS Fellowship, RWTH Aachen", year: "2024", side: "L",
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
            cc: "nl", label: "Just City, TU Delft", year: "2024", side: "L",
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
            cc: "at", label: "Financialisation workshop, Vienna", year: "2025", side: "T",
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
            cc: "nl", label: "Complexity School, Amsterdam", year: "2026", side: "L",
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
            cc: "nl", label: "Futuring Summer School, Utrecht", year: "2026", side: "L",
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
            cc: "be", label: "Reworlding School, Hasselt", year: "2026", side: "L",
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
            cc: "fr", label: "Inequality Symposium, Sciences Po", year: "2026", side: "L",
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
    overlay.style.cssText = "position:absolute;inset:0;pointer-events:none;z-index:800;";
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("style", "position:absolute;inset:0;width:100%;height:100%;");
    overlay.appendChild(svg);
    pane.appendChild(overlay);

    const group = new L.featureGroup();
    const items = [];

    fellowships.forEach(function (f, i) {
        const dot = L.divIcon({
            className: "",
            html: '<div style="width:6px;height:6px;border-radius:50%;background:#3949ab;border:1px solid #fff;box-shadow:0 0 2px rgba(0,0,0,.6);"></div>',
            iconSize: [8, 8], iconAnchor: [4, 4]
        });
        const marker = L.marker(f.coords, {icon: dot}).addTo(map)
            .bindPopup('<div style="max-width:320px;"><h3 style="margin-top:0;margin-bottom:8px;">' + (i + 1) + ". " + f.title + "</h3>" + f.text + "</div>");
        group.addLayer(marker);

        const label = document.createElement("div");
        label.style.cssText = "position:absolute;pointer-events:auto;cursor:pointer;display:flex;align-items:center;gap:5px;" +
            "background:#fff;color:#222;border:1px solid #3949ab;border-radius:4px;padding:1px 6px;font:10.5px/16px sans-serif;" +
            "white-space:nowrap;box-shadow:0 1px 4px rgba(0,0,0,.25);";
        label.innerHTML = '<img src="https://flagcdn.com/w40/' + f.cc + '.png" alt="' + f.cc + '" style="width:18px;height:12px;object-fit:cover;border:1px solid #ccc;">' +
            "<b>" + (i + 1) + "</b><span>" + f.label + ", " + f.year + "</span>";
        label.addEventListener("click", function () { marker.openPopup(); });
        overlay.appendChild(label);

        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("stroke", "#3949ab");
        line.setAttribute("stroke-width", "0.8");
        line.setAttribute("stroke-opacity", "0.7");
        line.setAttribute("stroke-dasharray", "4 3");
        svg.appendChild(line);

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
                setLine(it, side === "L" ? x + w : x, y + 9);
            });
        });
        items.filter(function (it) { return it.f.side === "T" && it.vis; }).forEach(function (it) {
            const w = it.label.offsetWidth;
            const x = Math.max(10, Math.min(size.x - w - 10, it.pt.x - w / 2));
            const y = Math.max(10, it.pt.y - 110);
            it.label.style.left = x + "px";
            it.label.style.top = y + "px";
            setLine(it, x + w / 2, y + 19);
        });
    }

    function setLine(it, x1, y1) {
        it.line.setAttribute("x1", x1);
        it.line.setAttribute("y1", y1);
        it.line.setAttribute("x2", it.pt.x);
        it.line.setAttribute("y2", it.pt.y);
    }

    const pad = {paddingTopLeft: [340, 70], paddingBottomRight: [260, 30]};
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
