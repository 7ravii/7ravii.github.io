document.addEventListener("DOMContentLoaded", function () {

    const mapContainer = document.getElementById("fellowship-map");

    if (!mapContainer) return;

    const map = L.map("fellowship-map");

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution: "&copy; OpenStreetMap contributors",
            noWrap: true
        }
    ).addTo(map);

    const fellowships = [

        {
            coords: [12.9716, 77.5946],
            title: "Urban Fellowship Award",
            text: `
                <b>Indian Institute for Human Settlements (IIHS)</b><br>
                Bangalore, India<br>
                2018–2019<br><br>
                Urban governance, planning, ecology and infrastructure.
            `
        },

        {
            coords: [28.6139, 77.2090],
            title: "UGC Junior and Senior Research Fellowship",
            text: `
                <b>Government of India</b><br>
                New Delhi, India<br>
                2021–2025<br><br>
                Doctoral research on spatial justice and urban green infrastructure.
            `
        },

        {
            coords: [50.35, 6.9],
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
            coords: [51.6, 3.7],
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
            coords: [48.2082, 16.3738],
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
            coords: [53.0, 4.6],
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
            coords: [52.35, 6.2],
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
            coords: [50.75, 5.1],
            title: "Reworlding Spring School",
            text: `
                <b>Hasselt University</b><br>
                Hasselt, Belgium<br>
                2026<br><br>
                Institutions, governance and socio-environmental transitions.
            `
        },

        {
            coords: [48.8554, 2.0],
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

    const group = new L.featureGroup();

    fellowships.forEach(function (f, index) {

        const numberedIcon = L.divIcon({
            className: "",
            html: `
                <div style="
                    background:#3949ab;
                    color:white;
                    width:20px;
                    height:20px;
                    border-radius:50%;
                    line-height:20px;
                    text-align:center;
                    font-weight:bold;
                    font-size:11px;
                    border:2px solid white;box-sizing:content-box;
                    box-shadow:0 2px 6px rgba(0,0,0,0.4);
                ">
                    ${index + 1}
                </div>
            `,
            iconSize: [24, 24],
            iconAnchor: [12, 12]
        });

        const marker = L.marker(f.coords, {
            icon: numberedIcon
        })
        .addTo(map)
        .bindPopup(`
            <div style="max-width:320px;">
                <h3 style="margin-top:0; margin-bottom:8px;">
                    ${index + 1}. ${f.title}
                </h3>
                ${f.text}
            </div>
        `);

        group.addLayer(marker);

    });

    const tight = group.getBounds().pad(0.08);
    const centerView = () => map.fitBounds(tight);
    centerView();
    map.setMinZoom(map.getZoom());
    map.setMaxBounds(tight.pad(0.15));

    // View switcher so the crowded European markers can be inspected
    const views = {
        "World": centerView,
        "Europe": () => map.setView([50.5, 7], 6),
        "India": () => map.setView([21, 78], 5)
    };
    const ctrl = L.control({position: "topright"});
    ctrl.onAdd = function () {
        const div = L.DomUtil.create("div", "leaflet-bar");
        Object.keys(views).forEach(function (name) {
            const a = L.DomUtil.create("a", "", div);
            a.href = "#";
            a.textContent = name;
            a.style.cssText = "width:auto;padding:0 10px;background:#fff;color:#333;";
            L.DomEvent.on(a, "click", function (e) {
                L.DomEvent.preventDefault(e);
                views[name]();
            });
        });
        L.DomEvent.disableClickPropagation(div);
        return div;
    };
    ctrl.addTo(map);

});