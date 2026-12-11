# load-and-lantern

Interactive tools for loadandlantern.com, a One Lantern Media site. Plain built JavaScript and CSS, with no build step on GitHub and no requests of its own.

Privacy: Runs in your browser. The tool doesn't store or send what you type. This area is masked in our Microsoft Clarity recordings, though Clarity can still record clicks. The tool's code loads from jsDelivr, which receives your IP address.

| File | What it does |
|---|---|
| `watts-to-amps-converter.js` | Watts, amps and volts (any two give the third), plus amp-hours, watt-hours and kilowatt-hours at a stated nominal voltage. Shows the formula with every result. Prefill with a hash, e.g. `#w=1500&v=120` or `#ah=100&v=12.8`. |
| `solar-panel-calculator.js` | How many solar panels refill a power station and how long it takes, from the battery Wh, one panel's watts and peak sun hours, with 14% system losses (the PVWatts default). Checks the panels against the solar input limit the maker states for each station on our listings. Prefill with a hash, e.g. `#s=ecoflow-delta-3&pw=200&sh=5` or `#wh=1024&pw=200&sh=5`. |
| `tools.css` | Styles shared by the site's tools. |
| `fonts.css`, `fonts/` | Self-hosted Unbounded and Karla (SIL Open Font License 1.1, licenses in `fonts/`). |

The site loads these through a small footer script, pinned to a commit with jsDelivr (`https://cdn.jsdelivr.net/gh/one-lantern-media/load-and-lantern@<commit>/...`). A repo change never reaches the live site until the footer is re-pinned.
