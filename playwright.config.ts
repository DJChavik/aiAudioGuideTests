// Copyright © 2026  Chistyakov Aleksander (github.com/redcoyote1-beep)
//
// Copyright (c) 2026 redcoyote1-beep
// Contact  Chistyakov Aleksander for any enquiries.


import { defineConfig, devices } from '@playwright/test';
import { baseurl } from './baseurl'
export default defineConfig({
    testDir: './tests',
    timeout: 45000,
    use: {
        baseURL: baseurl,
        locale: 'ru-RU',
    },
    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
                permissions: ['geolocation'],
                geolocation: { latitude: 59.9398, longitude: 30.3146 },
            },
        },
    ],
});