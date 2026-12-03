"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
exports.id = "_ssr_src_lib_authClient_ts";
exports.ids = ["_ssr_src_lib_authClient_ts"];
exports.modules = {

/***/ "(ssr)/./src/lib/authClient.ts":
/*!*******************************!*\
  !*** ./src/lib/authClient.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   authClient: () => (/* binding */ authClient),\n/* harmony export */   getAuthToken: () => (/* binding */ getAuthToken)\n/* harmony export */ });\n/* harmony import */ var _neondatabase_auth__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @neondatabase/auth */ \"(ssr)/../../node_modules/@neondatabase/auth/dist/neon-auth-ygjyFOIe.mjs\");\n/* __next_internal_client_entry_do_not_use__ authClient,getAuthToken auto */ \n// Neon Managed Better Auth. The browser talks to the branch's Auth URL directly;\n// Next 15 can't use the SDK's Next.js server proxy (it requires Next 16).\nconst authClient = (0,_neondatabase_auth__WEBPACK_IMPORTED_MODULE_0__.t)(\"https://ep-misty-sun-b4mxosmd.neonauth.c-6.us-east-2.aws.neon.tech/neondb/auth\");\n/**\n * Short-lived JWT for calling our own API routes as the signed-in user.\n * The SDK puts the JWT (from the `set-auth-jwt` header) on `session.token`; this\n * mirrors its internal getJWTToken(). `authClient.token()` is unreliable here because\n * the SDK dedupes /token with the cached getSession response.\n */ async function getAuthToken() {\n    const { data } = await authClient.getSession();\n    return data?.session?.token ?? null;\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHNzcikvLi9zcmMvbGliL2F1dGhDbGllbnQudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7OzZFQUVzRDtBQUV0RCxpRkFBaUY7QUFDakYsMEVBQTBFO0FBQ25FLE1BQU1DLGFBQWFELHFEQUFnQkEsQ0FBQ0UsZ0ZBQXFDLEVBQUc7QUFFbkY7Ozs7O0NBS0MsR0FDTSxlQUFlRztJQUNwQixNQUFNLEVBQUVDLElBQUksRUFBRSxHQUFHLE1BQU1MLFdBQVdNLFVBQVU7SUFDNUMsT0FBT0QsTUFBTUUsU0FBU0MsU0FBUztBQUNqQyIsInNvdXJjZXMiOlsiQzpcXFVzZXJzXFx3b2xvd1xcRGVza3RvcFxcZGVtb19wcm9qZWN0c1xcbWluaW5nbWFwc1xcbWluaW5nbWFwc1xcYXBwc1xcd2ViXFxzcmNcXGxpYlxcYXV0aENsaWVudC50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBjbGllbnRcIjtcblxuaW1wb3J0IHsgY3JlYXRlQXV0aENsaWVudCB9IGZyb20gXCJAbmVvbmRhdGFiYXNlL2F1dGhcIjtcblxuLy8gTmVvbiBNYW5hZ2VkIEJldHRlciBBdXRoLiBUaGUgYnJvd3NlciB0YWxrcyB0byB0aGUgYnJhbmNoJ3MgQXV0aCBVUkwgZGlyZWN0bHk7XG4vLyBOZXh0IDE1IGNhbid0IHVzZSB0aGUgU0RLJ3MgTmV4dC5qcyBzZXJ2ZXIgcHJveHkgKGl0IHJlcXVpcmVzIE5leHQgMTYpLlxuZXhwb3J0IGNvbnN0IGF1dGhDbGllbnQgPSBjcmVhdGVBdXRoQ2xpZW50KHByb2Nlc3MuZW52Lk5FWFRfUFVCTElDX05FT05fQVVUSF9VUkwhKTtcblxuLyoqXG4gKiBTaG9ydC1saXZlZCBKV1QgZm9yIGNhbGxpbmcgb3VyIG93biBBUEkgcm91dGVzIGFzIHRoZSBzaWduZWQtaW4gdXNlci5cbiAqIFRoZSBTREsgcHV0cyB0aGUgSldUIChmcm9tIHRoZSBgc2V0LWF1dGgtand0YCBoZWFkZXIpIG9uIGBzZXNzaW9uLnRva2VuYDsgdGhpc1xuICogbWlycm9ycyBpdHMgaW50ZXJuYWwgZ2V0SldUVG9rZW4oKS4gYGF1dGhDbGllbnQudG9rZW4oKWAgaXMgdW5yZWxpYWJsZSBoZXJlIGJlY2F1c2VcbiAqIHRoZSBTREsgZGVkdXBlcyAvdG9rZW4gd2l0aCB0aGUgY2FjaGVkIGdldFNlc3Npb24gcmVzcG9uc2UuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRBdXRoVG9rZW4oKTogUHJvbWlzZTxzdHJpbmcgfCBudWxsPiB7XG4gIGNvbnN0IHsgZGF0YSB9ID0gYXdhaXQgYXV0aENsaWVudC5nZXRTZXNzaW9uKCk7XG4gIHJldHVybiBkYXRhPy5zZXNzaW9uPy50b2tlbiA/PyBudWxsO1xufVxuIl0sIm5hbWVzIjpbImNyZWF0ZUF1dGhDbGllbnQiLCJhdXRoQ2xpZW50IiwicHJvY2VzcyIsImVudiIsIk5FWFRfUFVCTElDX05FT05fQVVUSF9VUkwiLCJnZXRBdXRoVG9rZW4iLCJkYXRhIiwiZ2V0U2Vzc2lvbiIsInNlc3Npb24iLCJ0b2tlbiJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(ssr)/./src/lib/authClient.ts\n");

/***/ })

};
;