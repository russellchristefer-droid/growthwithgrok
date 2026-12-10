//#region node_modules/.nitro/vite/services/ssr/assets/_tanstack-start-manifest_v-C7ySHivK.js
var tsrStartManifest = () => ({ routes: {
	__root__: {
		filePath: "/workspace/src/routes/__root.tsx",
		children: [
			"/",
			"/lab",
			"/play",
			"/course/$courseId",
			"/lesson/$courseId/$lessonId"
		],
		preloads: [
			"/assets/index-zJo3YeHu.js",
			"/assets/jsx-runtime-Dk72oS4N.js",
			"/assets/preload-helper-CgBIs4CJ.js",
			"/assets/progress-ER3q-8RJ.js"
		],
		scripts: [{ attrs: {
			type: "module",
			async: !0,
			src: "/assets/index-zJo3YeHu.js"
		} }]
	},
	"/": {
		filePath: "/workspace/src/routes/index.tsx",
		children: void 0,
		preloads: [
			"/assets/routes-XEBALlvT.js",
			"/assets/copy-QoHggzD6.js",
			"/assets/columns-D0FQn1f4.js"
		]
	},
	"/lab": {
		filePath: "/workspace/src/routes/lab.tsx",
		children: void 0,
		preloads: ["/assets/lab-TxsJ9Zs0.js", "/assets/copy-QoHggzD6.js"]
	},
	"/play": {
		filePath: "/workspace/src/routes/play.tsx",
		children: void 0,
		preloads: ["/assets/play-C6skEkDO.js"]
	},
	"/course/$courseId": {
		filePath: "/workspace/src/routes/course.$courseId.tsx",
		children: void 0,
		preloads: ["/assets/course._courseId-Ckhsud24.js"]
	},
	"/lesson/$courseId/$lessonId": {
		filePath: "/workspace/src/routes/lesson.$courseId.$lessonId.tsx",
		children: void 0,
		preloads: [
			"/assets/lesson._courseId._lessonId-wp26Ns3f.js",
			"/assets/copy-QoHggzD6.js",
			"/assets/columns-D0FQn1f4.js"
		]
	}
} });
//#endregion
export { tsrStartManifest };
