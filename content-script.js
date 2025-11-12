window.addEventListener("load", () => setUp());
const menu = document.createElement("div");
const slider = document.createElement("input");
const speedValue = document.createElement("div");

function setUp() {
	createSpeedMenu();
	toggleSpeedMenu();
}

window.addEventListener(
	"keydown",
	(e) => {
		if (e.altKey && e.key === "v") return toggleSpeedMenu();

		if (speedMenuIsOpen()) {
			switch (e.key) {
				case "Escape":
					toggleSpeedMenu();
					break;

				case "r":
					setSpeed(1);
					toggleSpeedMenu();
					break;
				case "ArrowRight":
					increaseSpeed();
					e.preventDefault();
					e.stopPropagation();

					break;
				case "ArrowLeft":
					decreaseSpeed();
					e.preventDefault();
					e.stopPropagation();

					break;
				default:
					const val = parseFloat(e.key);

					if (!isNaN(val)) {
						e.preventDefault();
						e.stopPropagation();
						setSpeed(val);
						return;
					}
			}
		}
	},
	{ capture: true }
);

function createSpeedMenu() {
	let lightTheme = !(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);

	menu.style = `
		z-index: 1000;
		position: fixed;
		bottom: 2em;
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		flex-direction: column;
		background: ${lightTheme ? "#fff" : "#000"};
		color: ${!lightTheme ? "#fff" : "#000"};
		padding: 20px 24px;
		border-radius: 16px;
		box-shadow: ${lightTheme ? "#0000007d" : "#ffffffad"} 0px 0px 12px 3px ;
		
		font-family: system-ui, sans-serif;
		text-align: center;
		border: 1px solid ${lightTheme ? "#ccc" : "#333"};
		transition: all .3s ease;
		min-width: 260px;
	`;
	const title = document.createElement("h3");
	title.innerText = "Playback Speed";
	title.style = "margin: 0 0 15px; font-size: 18px; display: inline-block;";

	const escape = document.createElement("div");
	escape.innerHTML = "&times;";
	escape.style = `
	position: absolute;
	top: 8px;
	right: 12px;
	font-size: 22px;
	cursor: pointer;
	color: inherit;
	opacity: 0.7;
	transition: opacity 0.2s ease, transform 0.2s ease;
`;
	escape.onmouseenter = () => {
		escape.style.opacity = "1";
		escape.style.transform = "scale(1.2)";
	};
	escape.onmouseleave = () => {
		escape.style.opacity = "0.7";
		escape.style.transform = "scale(1)";
	};
	escape.onclick = toggleSpeedMenu;
	menu.appendChild(escape);

	const btnContainer = document.createElement("div");
	btnContainer.style = "display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin-bottom: 16px;";

	[0.5, 1, 1.5, 2, 2.5, 3].forEach((n) => {
		const btn = document.createElement("button");
		btn.style = `
			padding: 8px 14px;
			border: none;
			border-radius: 8px;
			background: ${lightTheme ? "#e9e9e9" : "#222"};
			color: ${lightTheme ? "#000" : "#fff"};
			cursor: pointer;
			transition: all 0.2s ease;
			box-shadow: 0 2px 6px ${lightTheme ? "#0000001a" : "#ffffff1a"};
		`;
		btn.innerText = n + "x";
		btn.onmouseenter = () => {
			btn.style.transform = "scale(1.1)";
			btn.style.background = lightTheme ? "#c6c6c6ff" : "#323232ff";
		};
		btn.onmouseleave = () => {
			btn.style.transform = "scale(1)";
			btn.style.background = lightTheme ? "#e9e9e9" : "#222";
		};
		btn.onclick = () => {
			setSpeed(n);
			toggleSpeedMenu();
		};
		btnContainer.appendChild(btn);
	});

	const sliderContainer = document.createElement("div");
	sliderContainer.style = "margin-top: 12px;";

	slider.type = "range";
	slider.min = "0";
	slider.max = "10";
	slider.step = "0.1";
	slider.value = "1";
	slider.style = `
		width: 100%;
		cursor: pointer;
		accent-color: ${lightTheme ? "#0078ff" : "#00aaff"};
	`;

	speedValue.innerText = "1.0x";
	speedValue.style = "margin-top: 6px; font-size: 14px; opacity: 0.8;";

	slider.oninput = () => setSpeed(parseFloat(slider.value));

	sliderContainer.appendChild(slider);
	sliderContainer.appendChild(speedValue);

	menu.appendChild(title);
	menu.appendChild(btnContainer);
	menu.appendChild(sliderContainer);

	document.body.appendChild(menu);
}

function speedMenuIsOpen() {
	return menu.style.opacity !== "0";
}

function toggleSpeedMenu() {
	if (speedMenuIsOpen()) {
		menu.style.opacity = "0";
		setTimeout(() => {
			menu.style.display = "none";
		}, 300);
	} else {
		menu.style.display = "flex";
		setTimeout(() => {
			menu.style.opacity = "1";
		}, 1);
	}
}

function setSpeed(n) {
	slider.value = n;
	speedValue.innerText = n + "x";

	for (const element of [...document.querySelectorAll("video")]) {
		element.playbackRate = n;
	}
}

function increaseSpeed() {
	let n = parseFloat(slider.value);
	console.log(n);
	if (n >= 10) return;

	n += n >= 1 ? 1 : 0.1;
	n = Math.round(n * 10) / 10;

	speedValue.innerText = n + "x";
	slider.value = n;
	for (const element of [...document.querySelectorAll("video")]) {
		element.playbackRate = n;
	}
}

function decreaseSpeed() {
	let n = parseFloat(slider.value);
	if (n <= 0) return;

	n -= n > 1 ? 1 : 0.1;
	n = Math.round(n * 10) / 10;

	speedValue.innerText = n + "x";
	slider.value = n;
	for (const element of [...document.querySelectorAll("video")]) {
		element.playbackRate = n;
	}
}
