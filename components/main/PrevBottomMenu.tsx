"use client"
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useDpadNavigation } from "@/providers/DpadNavigationProvider";

const MENUS = [
    {
        id: 1,
        name: "Home",
        path: "",
        iconType: "svg",
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="text-white w-[4vw] h-[4vw]"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M19 8.71l-5.333 -4.148a2.666 2.666 0 0 0 -3.274 0l-5.334 4.148a2.665 2.665 0 0 0 -1.029 2.105v7.2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-7.2c0 -.823 -.38 -1.6 -1.03 -2.105" /><path d="M16 15c-2.21 1.333 -5.792 1.333 -8 0" /></svg>'
    },
    {
        id: 2,
        name: "Hotel Information",
        path: "hotel-info",
        iconType: "svg",
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="text-white w-[4vw] h-[4vw]"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M8 9l5 5v7h-5v-4m0 4h-5v-7l5 -5m1 1v-6a1 1 0 0 1 1 -1h10a1 1 0 0 1 1 1v17h-8" /><path d="M13 7l0 .01" /><path d="M17 7l0 .01" /><path d="M17 11l0 .01" /><path d="M17 15l0 .01" /></svg>'
    },
    {
        id: 3,
        name: "Live TV",
        path: "live-tv",
        iconType: "svg",
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="text-white w-[4vw] h-[4vw]"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -9" /><path d="M16 3l-4 4l-4 -4" /></svg>'
    },
    {
        id: 4,
        name: "Youtube",
        path: "youtube",
        iconType: "svg",
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="text-white w-[4vw] h-[4vw]"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M2 8a4 4 0 0 1 4 -4h12a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-12a4 4 0 0 1 -4 -4v-8" /><path d="M10 9l5 3l-5 3l0 -6" /></svg>'
    },
    {
        id: 5,
        name: "Netflix",
        path: "netflix",
        iconType: "svg",
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="text-white w-[4vw] h-[4vw]"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M9 3l10 18h-4l-10 -18l4 0" /><path d="M5 3v18h4v-10.5" /><path d="M19 21v-18h-4v10.5" /></svg>'
    },
    {
        id: 6,
        name: "Prime Video",
        path: "prime-video",
        iconType: "svg",
        icon: '<svg role="img" viewBox="0 0 24 24" class="w-[4vw] h-[4vw] fill-white"><path d="M22.787 15.292c-0.336 -0.43 -2.222 -0.204 -3.069 -0.103 -0.257 0.031 -0.296 -0.193 -0.065 -0.356 1.504 -1.056 3.968 -0.75 4.255 -0.397 0.288 0.357 -0.076 2.827 -1.485 4.007 -0.217 0.18 -0.423 0.084 -0.327 -0.155 0.317 -0.792 1.027 -2.566 0.69 -2.996m-1.093 1.248c-2.627 1.94 -6.437 2.97 -9.717 2.97 -4.597 0 -8.737 -1.7 -11.87 -4.528 -0.246 -0.222 -0.026 -0.525 0.27 -0.353 3.38 1.967 7.559 3.151 11.876 3.151a23.63 23.63 0 0 0 9.06 -1.854c0.444 -0.188 0.816 0.293 0.381 0.614m0.482 -5.038c-0.761 0 -1.346 -0.209 -1.755 -0.626 -0.409 -0.418 -0.613 -1.017 -0.613 -1.797 0 -0.799 0.209 -1.425 0.627 -1.88 0.418 -0.454 0.998 -0.682 1.741 -0.682 0.572 0 1.019 0.138 1.341 0.415 0.323 0.276 0.484 0.645 0.484 1.105 0 0.461 -0.174 0.81 -0.52 1.046 -0.348 0.237 -0.86 0.355 -1.535 0.355 -0.35 0 -0.654 -0.034 -0.912 -0.101 0.037 0.411 0.161 0.706 0.373 0.884 0.212 0.178 0.533 0.268 0.963 0.268 0.172 0 0.34 -0.011 0.502 -0.033a6.208 6.208 0 0 0 0.733 -0.157 0.304 0.304 0 0 1 0.046 -0.004c0.104 0 0.156 0.07 0.156 0.212v0.424c0 0.098 -0.013 0.167 -0.04 0.207a0.341 0.341 0 0 1 -0.162 0.106 3.954 3.954 0 0 1 -1.429 0.258m-0.304 -2.893c0.314 0 0.541 -0.048 0.682 -0.143 0.142 -0.095 0.212 -0.241 0.212 -0.438 0 -0.387 -0.23 -0.58 -0.69 -0.58 -0.59 0 -0.931 0.362 -1.024 1.087 0.246 0.05 0.52 0.074 0.82 0.074m-9.84 2.755c-0.08 0 -0.139 -0.018 -0.176 -0.055 -0.036 -0.037 -0.055 -0.096 -0.055 -0.175V6.886c0 -0.086 0.019 -0.146 0.055 -0.18 0.037 -0.034 0.096 -0.05 0.176 -0.05h0.663c0.141 0 0.227 0.067 0.258 0.202l0.074 0.249c0.325 -0.215 0.619 -0.367 0.88 -0.456 0.26 -0.09 0.53 -0.134 0.806 -0.134 0.553 0 0.943 0.197 1.17 0.59a3.77 3.77 0 0 1 0.885 -0.452c0.276 -0.092 0.562 -0.138 0.857 -0.138 0.43 0 0.763 0.12 1 0.36 0.236 0.239 0.354 0.574 0.354 1.004v3.253c0 0.08 -0.017 0.138 -0.05 0.175 -0.034 0.037 -0.094 0.055 -0.18 0.055h-0.885c-0.08 0 -0.138 -0.018 -0.175 -0.055 -0.037 -0.037 -0.055 -0.096 -0.055 -0.175V8.176c0 -0.418 -0.188 -0.627 -0.562 -0.627 -0.332 0 -0.667 0.08 -1.005 0.24v3.345c0 0.08 -0.017 0.138 -0.05 0.175 -0.034 0.037 -0.094 0.055 -0.18 0.055h-0.884c-0.08 0 -0.139 -0.018 -0.176 -0.055 -0.036 -0.037 -0.055 -0.096 -0.055 -0.175V8.176c0 -0.418 -0.187 -0.627 -0.562 -0.627 -0.344 0 -0.682 0.083 -1.013 0.249v3.336c0 0.08 -0.017 0.138 -0.051 0.175 -0.034 0.037 -0.094 0.055 -0.18 0.055zM9.987 5.927c-0.234 0 -0.42 -0.064 -0.562 -0.193 -0.142 -0.129 -0.212 -0.304 -0.212 -0.525 0 -0.221 0.07 -0.397 0.212 -0.526 0.141 -0.129 0.328 -0.193 0.562 -0.193 0.233 0 0.42 0.064 0.562 0.193a0.676 0.676 0 0 1 0.212 0.526c0 0.22 -0.07 0.396 -0.212 0.525 -0.141 0.129 -0.329 0.193 -0.562 0.193m-0.443 5.437c-0.08 0 -0.138 -0.019 -0.175 -0.055 -0.037 -0.037 -0.055 -0.096 -0.055 -0.176V6.886c0 -0.086 0.018 -0.146 0.055 -0.18 0.037 -0.034 0.096 -0.05 0.175 -0.05h0.885c0.086 0 0.146 0.016 0.18 0.05s0.05 0.094 0.05 0.18v4.247c0 0.08 -0.017 0.139 -0.05 0.176 -0.034 0.036 -0.094 0.055 -0.18 0.055zm-3.681 0c-0.08 0 -0.139 -0.018 -0.176 -0.055 -0.036 -0.037 -0.055 -0.096 -0.055 -0.175V6.886c0 -0.086 0.019 -0.146 0.055 -0.18 0.037 -0.034 0.096 -0.05 0.176 -0.05h0.663c0.141 0 0.227 0.067 0.258 0.202l0.12 0.497c0.245 -0.27 0.477 -0.462 0.695 -0.575 0.219 -0.114 0.45 -0.17 0.696 -0.17h0.13c0.085 0 0.147 0.016 0.183 0.05 0.037 0.034 0.056 0.094 0.056 0.18v0.773c0 0.08 -0.017 0.139 -0.051 0.176 -0.034 0.036 -0.094 0.055 -0.18 0.055a1.93 1.93 0 0 1 -0.166 -0.01 2.968 2.968 0 0 0 -0.258 -0.009c-0.14 0 -0.313 0.02 -0.516 0.06 -0.202 0.04 -0.374 0.091 -0.515 0.152v3.097c0 0.08 -0.018 0.138 -0.051 0.175 -0.034 0.037 -0.094 0.055 -0.18 0.055zM0.344 13.262c-0.08 0 -0.138 -0.017 -0.175 -0.05 -0.037 -0.034 -0.055 -0.095 -0.055 -0.18V6.886c0 -0.086 0.018 -0.146 0.055 -0.18 0.037 -0.034 0.095 -0.05 0.175 -0.05h0.664c0.14 0 0.227 0.067 0.258 0.202l0.064 0.24a2.03 2.03 0 0 1 0.668 -0.424 2.13 2.13 0 0 1 0.797 -0.157c0.596 0 1.067 0.218 1.414 0.654 0.348 0.437 0.521 1.026 0.521 1.77 0 0.51 -0.086 0.955 -0.258 1.336 -0.172 0.38 -0.405 0.674 -0.7 0.88a1.727 1.727 0 0 1 -1.014 0.308c-0.252 0 -0.491 -0.04 -0.719 -0.12a1.74 1.74 0 0 1 -0.58 -0.331v2.018c0 0.085 -0.017 0.146 -0.05 0.18 -0.034 0.033 -0.095 0.05 -0.18 0.05zm2.018 -2.81c0.344 0 0.597 -0.117 0.76 -0.35 0.163 -0.234 0.245 -0.603 0.245 -1.106 0 -0.51 -0.08 -0.882 -0.24 -1.115 -0.16 -0.234 -0.415 -0.35 -0.765 -0.35 -0.32 0 -0.62 0.083 -0.903 0.248v2.424c0.27 0.166 0.571 0.249 0.903 0.249Z" stroke-width="1"></path></svg>',
    },
    {
        id: 7,
        name: "Vidio",
        path: "vidio",
        iconType: "svg",
        icon: '<svg class="w-[4vw] h-[4vw] fill-white" viewBox="0 0 388 130" version="1.1"><g id="fill:ffffffff"></g><g id="fill:ffffff"><path fill="#fff" opacity="1.00" d=" M 111.17 0.00 L 113.81 0.00 C 121.27 0.66 127.34 6.58 129.49 13.55 C 133.47 26.78 131.81 40.98 128.04 54.06 C 119.63 84.03 99.62 110.85 72.60 126.50 C 69.66 128.27 66.37 129.61 62.91 129.84 C 56.06 130.13 49.39 125.34 47.36 118.81 C 46.32 115.67 46.76 112.32 47.10 109.10 C 48.54 95.39 50.09 81.69 51.56 67.97 C 52.24 61.31 53.74 54.71 53.60 47.98 C 53.51 41.97 49.39 36.41 43.97 34.02 C 37.51 31.75 29.26 33.27 25.21 39.16 C 21.41 44.55 20.77 52.59 25.13 57.86 C 27.82 61.55 32.92 62.62 35.18 66.71 C 39.31 73.33 33.90 83.36 25.96 83.15 C 18.04 82.71 11.84 76.74 7.22 70.81 C 3.03 65.58 1.16 59.01 0.00 52.52 L 0.00 48.28 C 0.53 38.38 4.25 28.45 11.52 21.53 C 19.66 13.33 31.80 9.91 43.13 11.39 C 59.32 13.01 73.50 26.74 75.26 42.99 C 76.73 59.80 72.98 76.42 71.02 93.02 C 70.41 94.92 71.96 97.10 74.04 96.47 C 93.25 81.50 106.39 58.94 109.84 34.81 C 103.20 32.85 96.42 28.23 95.30 20.90 C 93.32 11.08 101.06 0.60 111.17 0.00 Z" /><path fill="#fff" opacity="1.00" d=" M 151.50 18.63 C 159.08 15.30 168.27 22.78 166.35 30.92 C 165.22 39.44 153.27 42.73 147.59 36.53 C 142.12 31.35 144.31 21.01 151.50 18.63 Z" /><path fill="#fff" opacity="1.00" d=" M 229.88 24.85 C 232.43 17.62 242.59 16.02 248.02 20.88 C 251.19 23.57 252.18 28.18 250.94 32.07 C 245.32 51.36 239.84 70.68 234.19 89.96 C 233.47 92.70 231.87 95.80 233.50 98.53 C 235.54 101.42 239.82 101.33 242.64 99.73 C 248.58 96.11 252.38 89.89 254.46 83.39 C 257.78 73.40 260.75 63.29 263.36 53.09 C 264.32 48.96 267.76 45.72 271.96 45.07 C 277.61 43.40 283.63 47.55 285.04 53.04 C 285.84 56.31 284.30 59.47 283.51 62.57 C 280.55 73.40 277.27 84.15 274.37 94.99 C 273.32 99.53 279.36 102.38 282.82 99.91 C 291.62 94.02 295.34 83.46 299.06 74.03 C 303.31 64.96 309.02 56.15 317.48 50.50 C 328.91 42.52 345.97 43.60 356.02 53.37 C 358.18 53.35 360.30 52.95 362.37 52.33 C 360.33 42.82 371.44 34.51 380.01 38.80 C 387.86 41.80 389.68 53.13 383.94 58.93 C 378.17 65.16 369.27 66.12 361.62 68.65 C 361.90 83.64 356.39 99.79 343.85 108.82 C 335.92 114.63 325.40 115.00 316.06 113.27 C 308.54 111.94 301.52 107.22 298.46 100.07 C 293.41 107.21 285.93 113.10 277.04 114.19 C 268.43 115.96 258.12 113.36 253.60 105.25 C 248.02 111.15 240.19 114.81 232.02 114.77 C 224.42 115.38 216.03 112.46 212.11 105.55 C 204.82 112.00 194.65 115.11 185.00 114.10 C 178.28 113.45 172.51 108.49 170.39 102.16 C 165.85 107.57 160.11 112.51 153.00 113.93 C 145.15 115.80 135.88 114.87 129.85 109.04 C 124.99 104.10 124.57 96.52 126.29 90.15 C 130.00 77.45 133.57 64.71 137.26 52.01 C 138.84 46.79 144.80 43.51 150.07 45.05 C 155.67 46.30 159.89 52.28 158.39 58.00 C 155.07 70.38 151.38 82.66 147.94 95.01 C 146.81 98.04 150.06 101.13 153.03 100.73 C 155.63 100.89 157.69 99.04 159.47 97.41 C 166.30 90.44 169.96 81.19 173.11 72.13 C 177.85 60.97 185.54 49.28 197.88 45.87 C 206.14 44.30 215.19 45.86 222.13 50.72 C 224.77 42.12 227.27 33.47 229.88 24.85 M 202.22 63.44 C 198.78 65.03 196.36 68.13 194.16 71.12 C 190.61 76.32 187.83 82.66 188.99 89.08 C 189.40 92.58 192.35 95.80 195.98 95.89 C 200.86 95.97 205.91 93.92 208.82 89.90 C 212.39 85.00 214.87 79.06 214.77 72.92 C 214.38 69.94 213.81 66.61 211.41 64.54 C 208.95 62.27 205.17 62.00 202.22 63.44 M 332.52 64.56 C 325.20 66.57 320.97 73.77 318.64 80.50 C 317.08 84.81 315.55 90.39 318.74 94.35 C 321.04 97.27 325.22 97.13 328.53 96.55 C 334.89 94.41 339.15 88.45 341.44 82.40 C 342.78 78.20 344.29 73.53 342.69 69.20 C 341.30 65.19 336.36 63.51 332.52 64.56 Z" /><path fill="#fff" opacity="1.00" d=" M 277.30 18.41 C 282.84 15.61 290.35 18.59 292.34 24.49 C 294.67 29.88 291.50 36.93 285.81 38.57 C 280.74 40.52 274.23 38.13 272.07 33.03 C 269.46 27.82 271.93 20.73 277.30 18.41 Z" /></g></svg>',
    },
    {
        id: 8,
        name: "Disney + Hotstar",
        path: "disney",
        iconType: "image",
        img: '/images/brand/disney.svg',
    },
    {
        id: 9,
        name: "International Time",
        path: "international-time",
        iconType: "svg",
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="text-white w-[4vw] h-[4vw]"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M21 12.3a9 9 0 1 0 -8.683 8.694" /><path d="M12 7v5l2 2" /><path d="M16 19a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" /></svg>'
    },
    {
        id: 10,
        name: "Dining",
        path: "dining",
        iconType: "svg",
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" class="text-white w-[4vw] h-[4vw]"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 11h16a1 1 0 0 1 1 1v.5c0 1.5 -2.517 5.573 -4 6.5v1a1 1 0 0 1 -1 1h-8a1 1 0 0 1 -1 -1v-1c-1.687 -1.054 -4 -5 -4 -6.5v-.5a1 1 0 0 1 1 -1" /><path d="M12 4a2.4 2.4 0 0 0 -1 2a2.4 2.4 0 0 0 1 2" /><path d="M16 4a2.4 2.4 0 0 0 -1 2a2.4 2.4 0 0 0 1 2" /><path d="M8 4a2.4 2.4 0 0 0 -1 2a2.4 2.4 0 0 0 1 2" /></svg>'
    },
    {
        id: 11,
        name: "Transport",
        path: "transport",
        iconType: "svg",
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="text-white w-[4vw] h-[4vw]"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M4 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M16 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M4 17h-2v-11a1 1 0 0 1 1 -1h14a5 7 0 0 1 5 7v5h-2m-4 0h-8" /><path d="M16 5l1.5 7l4.5 0" /><path d="M2 10l15 0" /><path d="M7 5l0 5" /><path d="M12 5l0 5" /></svg>'
    },
    {
        id: 12,
        name: "Offers",
        path: "offers",
        iconType: "svg",
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="text-white w-[4vw] h-[4vw]"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M3 8v4.172a2 2 0 0 0 .586 1.414l5.71 5.71a2.41 2.41 0 0 0 3.408 0l3.592 -3.592a2.41 2.41 0 0 0 0 -3.408l-5.71 -5.71a2 2 0 0 0 -1.414 -.586h-4.172a2 2 0 0 0 -2 2" /><path d="M18 19l1.592 -1.592a4.82 4.82 0 0 0 0 -6.816l-4.592 -4.592" /><path d="M7 10h-.01" /></svg>'
    },
    {
        id: 13,
        name: "Room Service",
        path: "room-service",
        iconType: "svg",
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="text-white w-[4vw] h-[4vw]"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M8.5 10a1.5 1.5 0 0 1 -1.5 -1.5a5.5 5.5 0 0 1 11 0v10.5a2 2 0 0 1 -2 2h-7a2 2 0 0 1 -2 -2v-2c0 -1.38 .71 -2.444 1.88 -3.175l4.424 -2.765c1.055 -.66 1.696 -1.316 1.696 -2.56a2.5 2.5 0 1 0 -5 0a1.5 1.5 0 0 1 -1.5 1.5" /></svg>'
    },
    // {
    //     id: 14,
    //     name: "Tools",
    //     path: "tools",
    //     iconType: "svg",
    //     icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="text-white w-[4vw] h-[4vw]"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M7 10h3v-3l-3.5 -3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1 -3 3l-6 -6a6 6 0 0 1 -8 -8l3.5 3.5" /></svg>'
    // },
]

export default function PrevBottomMenu() {
    const [activeIndex, setActiveIndex] = useState(0);
    const router = useRouter();
    const listRef = useRef<HTMLUListElement>(null);
    const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
    // Ref ke tombol asli di dalam tiap <li> — ini yang benar-benar menerima
    // DOM focus (bukan <li>-nya, karena <li> tidak bisa di-focus).
    const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const pathname = usePathname();

    // D-pad zone navigation
    const { activeZone, setZone } = useDpadNavigation();

    // Ambil devicePath dari pathname
    // contoh pathname: /app/test-path/hotel-info → split → ["", "app", "test-path", "hotel-info"]
    const devicePath = pathname.split("/")[2] ?? "";

    const buildHref = (path: string) => {
        return path
            ? `/prev/${devicePath}/${path}`
            : `/prev/${devicePath}`;
    };

    // Sync active index saat pathname berubah
    useEffect(() => {
        const index = MENUS.findIndex(
            (menu) => buildHref(menu.path) === pathname
        );
        if (index !== -1 && index !== activeIndex) {
            setActiveIndex(index);
        }
    }, [pathname]);

    /**
     * Keyboard navigation khusus untuk zona "bottom-menu".
     *
     * Logika:
     * ─ ArrowLeft   → item sebelumnya (batas: 0)
     * ─ ArrowRight  → item berikutnya (batas: MENUS.length - 1)
     * ─ ArrowUp     → pindah zona ke "header"
     * ─ Enter/OK    → navigasi ke halaman menu yang dipilih
     */
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            // Hanya proses input saat zona aktif adalah "bottom-menu"
            if (activeZone !== "bottom-menu") return;

            const key = e.key;

            if (key === "ArrowRight") {
                e.preventDefault();
                setActiveIndex((prev) => Math.min(prev + 1, MENUS.length - 1));
                return;
            }

            if (key === "ArrowLeft") {
                e.preventDefault();
                setActiveIndex((prev) => Math.max(prev - 1, 0));
                return;
            }

            if (key === "ArrowUp") {
                e.preventDefault();
                // Naik ke zona content (konten halaman jadi perantara sebelum ke header)
                setZone("content");
                return;
            }

            if (
                key === "Enter" ||
                key === "NumpadEnter" ||
                key === "OK" ||
                key === "Select" ||
                e.keyCode === 13
            ) {
                e.preventDefault();
                router.push(buildHref(MENUS[activeIndex].path));
                return;
            }
        };

        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [activeZone, activeIndex, router, devicePath, setZone]);

    // Auto-scroll ke item aktif
    useEffect(() => {
        const el = itemRefs.current[activeIndex];
        el?.scrollIntoView({
            behavior: "smooth",
            inline: "center",
            block: "nearest",
        });
    }, [activeIndex]);

    const isBottomActive = activeZone === "bottom-menu";

    // Pindahkan DOM focus asli ke tombol yang sedang aktif setiap kali zone
    // "bottom-menu" jadi aktif (termasuk saat GmGreeting ditutup, saat
    // masuk dari Header/content lewat ArrowDown, dan saat activeIndex
    // berubah karena ArrowLeft/Right).
    useEffect(() => {
        if (!isBottomActive) return;
        const t = setTimeout(() => buttonRefs.current[activeIndex]?.focus(), 50);
        return () => clearTimeout(t);
    }, [isBottomActive, activeIndex]);

    return (
        <section className="fixed bottom-[2vw] z-50 w-full">
            <ul
                ref={listRef}
                className="flex items-end gap-[3vw] pb-[2vw] overflow-x-auto overflow-y-hidden flex-nowrap w-screen px-[5vw] h-[12vw] scrollbar-hide"
            >
                {MENUS.map((menu, i) => (
                    <li
                        key={menu.id}
                        ref={(el) => { itemRefs.current[i] = el; }}
                        className={`
                            transition-all duration-200
                            ${activeIndex === i && isBottomActive ? "scale-110" : ""}
                            ${activeIndex === i && !isBottomActive ? "scale-105 opacity-80" : ""}
                            ${activeIndex !== i ? "opacity-60" : ""}
                        `}
                    >
                        <button
                            ref={(el) => { buttonRefs.current[i] = el; }}
                            type="button"
                            tabIndex={-1}
                            onClick={() => {
                                setZone("bottom-menu");
                                setActiveIndex(i);
                                router.push(buildHref(menu.path));
                            }}
                            onKeyDown={(e) => {
                                if (
                                    e.key === "Enter" ||
                                    e.key === "NumpadEnter" ||
                                    e.key === "OK" ||
                                    e.keyCode === 13
                                ) {
                                    e.preventDefault();
                                    router.push(buildHref(menu.path));
                                }
                            }}
                            className="font-primary flex flex-col items-center gap-[.3vw] cursor-pointer outline-none"
                        >
                            <div
                                className={`
                                    p-[.5vw]
                                    ${activeIndex === i && isBottomActive
                                        ? "border-[.2vw] border-white rounded-[1vw] bg-[#252525]"
                                        : activeIndex === i
                                        ? "border-[.2vw] border-white/40 rounded-[1vw] bg-[#252525]/50"
                                        : ""
                                    }
                                `}
                            >
                                {menu.iconType === "svg" && menu.icon && (
                                    <span
                                        className="block"
                                        dangerouslySetInnerHTML={{ __html: menu.icon }}
                                    />
                                )}

                                {menu.iconType === "image" && menu.img && (
                                    <div className="relative w-[4vw] h-[4vw]">
                                        <Image
                                            src={menu.img}
                                            alt={menu.name}
                                            fill
                                            className="object-contain invert brightness-0"
                                        />
                                    </div>
                                )}
                            </div>

                            <p
                                className={`
                                    text-[1.1vw] uppercase text-white text-center leading-[120%]
                                    ${activeIndex === i ? "block" : "hidden"}
                                `}
                            >
                                {menu.name}
                            </p>
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
}