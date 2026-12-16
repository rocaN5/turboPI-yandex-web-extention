const tpi_sto_thead_preset = /*html*/`
<thead class="tpi-sto--table-thead-wrapper">
    <tr class="tpi-sto--table-thead">
        <th class="tpi-sto--table-thead-item tpi-sto--table-thead-item-sticky">
            <div class="tpi-sto--table-thead-data">#</div>
        </th>
        <th class="tpi-sto--table-thead-item tpi-sto--table-thead-item-sticky">
            <div class="tpi-sto--table-thead-data">Код грузоместа</div>
        </th>
        <th class="tpi-sto--table-thead-item">
            <div class="tpi-sto--table-thead-data">Номер заказа / XDOC</div>
        </th>
        <th class="tpi-sto--table-thead-item">
            <div class="tpi-sto--table-thead-data">Тип грузоместа</div>
        </th>
        <th class="tpi-sto--table-thead-item">
            <div class="tpi-sto--table-thead-data">Расширенный статус</div>
        </th>
        <th class="tpi-sto--table-thead-item">
            <div class="tpi-sto--table-thead-data">Статус грузоместа</div>
        </th>
        <th class="tpi-sto--table-thead-item">
            <div class="tpi-sto--table-thead-data">Родительское грузоместо</div>
        </th>
        <th class="tpi-sto--table-thead-item">
            <div class="tpi-sto--table-thead-data">Грузоместа</div>
        </th>
        <th class="tpi-sto--table-thead-item">
            <div class="tpi-sto--table-thead-data">Имя ячейки</div>
        </th>
        <th class="tpi-sto--table-thead-item">
            <div class="tpi-sto--table-thead-data">Адрес ячейки</div>
        </th>
        <th class="tpi-sto--table-thead-item">
            <div class="tpi-sto--table-thead-data">Номер поставки</div>
        </th>
        <th class="tpi-sto--table-thead-item">
            <div class="tpi-sto--table-thead-data">Номер отгрузки</div>
        </th>
        <th class="tpi-sto--table-thead-item">
            <div class="tpi-sto--table-thead-data">Откуда</div>
        </th>
        <th class="tpi-sto--table-thead-item">
            <div class="tpi-sto--table-thead-data">Куда</div>
        </th>
        <th class="tpi-sto--table-thead-item">
            <div class="tpi-sto--table-thead-data">Направления группировки</div>
        </th>
        <th class="tpi-sto--table-thead-item">
            <div class="tpi-sto--table-thead-data">Дата создания</div>
        </th>
        <th class="tpi-sto--table-thead-item">
            <div class="tpi-sto--table-thead-data">Дата приемки</div>
        </th>
        <th class="tpi-sto--table-thead-item">
            <div class="tpi-sto--table-thead-data">Дата отгрузки</div>
        </th>
        <th class="tpi-sto--table-thead-item">
            <div class="tpi-sto--table-thead-data">ПДО</div>
        </th>
        <th class="tpi-sto--table-thead-item tpi-sto--table-thead-item-actions">
            <div class="tpi-sto--table-thead-data"></div>
        </th>
    </tr>
</thead>
`,
tpi_sto_liquid_glass_svg = `
<svg style="display: none;">
    <filter id="container-glass" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.008 0.008" numOctaves="2" seed="92" result="noise"></feTurbulence>
        <feGaussianBlur in="noise" stdDeviation="0.02" result="blur"></feGaussianBlur>
        <feDisplacementMap in="SourceGraphic" in2="blur" scale="50" xChannelSelector="R" yChannelSelector="G"></feDisplacementMap>
    </filter>
    <filter id="settings-glass" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.005 0.05" numOctaves="5" seed="15" result="noise"></feTurbulence>
        <feGaussianBlur in="noise" stdDeviation="0.02" result="blur"></feGaussianBlur>
        <feDisplacementMap in="SourceGraphic" in2="blur" scale="30" xChannelSelector="R" yChannelSelector="G"></feDisplacementMap>
    </filter>
</svg>
`,
tpi_sto_change_version = `
<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <circle cx="5" cy="6" r="3"></circle>
    <path d="M12 6h5a2 2 0 0 1 2 2v7"></path>
    <path d="m15 9-3-3 3-3"></path>
    <circle cx="19" cy="18" r="3"></circle>
    <path d="M12 18H7a2 2 0 0 1-2-2V9"></path>
    <path d="m9 15 3 3-3 3"></path>
</svg>
`,
tpi_sto_icon_decrease = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="14px" width="14px" xmlns="http://www.w3.org/2000/svg">
    <path fill="none" d="M0 0h24v24H0z"></path><path d="M22 3.41 16.71 8.7 20 12h-8V4l3.29 3.29L20.59 2 22 3.41zM3.41 22l5.29-5.29L12 20v-8H4l3.29 3.29L2 20.59 3.41 22z"></path>
</svg>
`,
tpi_sto_icon_increase = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="14px" width="14px" xmlns="http://www.w3.org/2000/svg">
    <path fill="none" d="M0 0h24v24H0z"></path>
    <path d="M21 11V3h-8l3.29 3.29-10 10L3 13v8h8l-3.29-3.29 10-10z"></path>
</svg>
`,
tpi_sto_icon_pin = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="14px" width="14px" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.3126 10.1753L20.8984 11.5895L20.1913 10.8824L15.9486 15.125L15.2415 18.6606L13.8273 20.0748L9.58466 15.8321L4.63492 20.7819L3.2207 19.3677L8.17045 14.4179L3.92781 10.1753L5.34202 8.76107L8.87756 8.05396L13.1202 3.81132L12.4131 3.10422L13.8273 1.69L22.3126 10.1753Z"></path>
</svg>
`,
tpi_sto_icon_search_static = `
<svg class="tpi-sto--search-icon-static" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <circle class="glass" cx="10.5" cy="10.5" r="7.5" fill="none" stroke="#000" stroke-width="1.5"/>
    <circle class="glassGap" cx="10.5" cy="10.5" r="7.5" fill="none" stroke="#000" stroke-width="1.5"/>
    <path class="handle" d="m16.563 16.458 4.223 5.372-1.572 1.236-4.21-5.356" fill="#000"/>
</svg>
`,
tpi_sto_icon_no_data = `
<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 512 512">
    <path d="M256,0C114.62,0,0,114.62,0,256s114.62,256,256,256,256-114.62,256-256S397.38,0,256,0ZM256,464c-114.88,0-208-93.12-208-208S141.12,48,256,48s208,93.12,208,208-93.12,208-208,208Z"/>
    <line x1="79.47" y1="432.53" x2="432.53" y2="79.47" stroke="currentColor" stroke-miterlimit="10" stroke-width="50"/>
</svg>
`,
tpi_sto_icon_copy = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 512">
    <path d="M280 64l40 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 128C0 92.7 28.7 64 64 64l40 0 9.6 0C121 27.5 153.3 0 192 0s71 27.5 78.4 64l9.6 0zM64 112c-8.8 0-16 7.2-16 16l0 320c0 8.8 7.2 16 16 16l256 0c8.8 0 16-7.2 16-16l0-320c0-8.8-7.2-16-16-16l-16 0 0 24c0 13.3-10.7 24-24 24l-88 0-88 0c-13.3 0-24-10.7-24-24l0-24-16 0zm128-8a24 24 0 1 0 0-48 24 24 0 1 0 0 48z"></path>
</svg>
`,
tpi_sto_icon_copy_mono = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.0943 7.14643C17.6874 6.93123 17.9818 6.85378 18.1449 6.82608C18.1461 6.87823 18.1449 6.92051 18.1422 6.94825C17.9096 9.39217 16.8906 15.4048 16.3672 18.2026C16.2447 18.8578 16.1507 19.1697 15.5179 18.798C15.1014 18.5532 14.7245 18.2452 14.3207 17.9805C12.9961 17.1121 11.1 15.8189 11.2557 15.8967C9.95162 15.0373 10.4975 14.5111 11.2255 13.8093C11.3434 13.6957 11.466 13.5775 11.5863 13.4525C11.64 13.3967 11.9027 13.1524 12.2731 12.8081C13.4612 11.7035 15.7571 9.56903 15.8151 9.32202C15.8246 9.2815 15.8334 9.13045 15.7436 9.05068C15.6539 8.97092 15.5215 8.9982 15.4259 9.01989C15.2904 9.05064 13.1326 10.4769 8.95243 13.2986C8.33994 13.7192 7.78517 13.9242 7.28811 13.9134L7.29256 13.9156C6.63781 13.6847 5.9849 13.4859 5.32855 13.286C4.89736 13.1546 4.46469 13.0228 4.02904 12.8812C3.92249 12.8466 3.81853 12.8137 3.72083 12.783C8.24781 10.8109 11.263 9.51243 12.7739 8.884C14.9684 7.97124 16.2701 7.44551 17.0943 7.14643ZM19.5169 5.21806C19.2635 5.01244 18.985 4.91807 18.7915 4.87185C18.5917 4.82412 18.4018 4.80876 18.2578 4.8113C17.7814 4.81969 17.2697 4.95518 16.4121 5.26637C15.5373 5.58382 14.193 6.12763 12.0058 7.03736C10.4638 7.67874 7.39388 9.00115 2.80365 11.001C2.40046 11.1622 2.03086 11.3451 1.73884 11.5619C1.46919 11.7622 1.09173 12.1205 1.02268 12.6714C0.970519 13.0874 1.09182 13.4714 1.33782 13.7738C1.55198 14.037 1.82635 14.1969 2.03529 14.2981C2.34545 14.4483 2.76276 14.5791 3.12952 14.6941C3.70264 14.8737 4.27444 15.0572 4.84879 15.233C6.62691 15.7773 8.09066 16.2253 9.7012 17.2866C10.8825 18.0651 12.041 18.8775 13.2243 19.6531C13.6559 19.936 14.0593 20.2607 14.5049 20.5224C14.9916 20.8084 15.6104 21.0692 16.3636 20.9998C17.5019 20.8951 18.0941 19.8479 18.3331 18.5703C18.8552 15.7796 19.8909 9.68351 20.1332 7.13774C20.1648 6.80544 20.1278 6.433 20.097 6.25318C20.0653 6.068 19.9684 5.58448 19.5169 5.21806Z"></path>
</svg>
`,
tpi_sto_icon_search_loading = `
<svg class="tpi-sto--search-icon-loading tpi-cc-print-all-icon-loading" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,20a9,9,0,1,1,9-9A9,9,0,0,1,12,21Z"></path>
    <rect x="11" y="6" rx="1" width="2" height="7">
        <animateTransform attributeName="transform" type="rotate" dur="9s" values="0 12 12;360 12 12" repeatCount="indefinite"></animateTransform>
    </rect>
    <rect x="11" y="11" rx="1" width="2" height="9">
        <animateTransform attributeName="transform" type="rotate" dur="0.75s" values="0 12 12;360 12 12" repeatCount="indefinite"></animateTransform>
    </rect>
</svg>
`,
tpi_sto_icon_pin_chevron_up = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <path fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="48" d="m112 328 144-144 144 144"></path>
</svg>
`,
tpi_sto_icon_pin_chevron_down = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/>
</svg>
`,
tpi_sto_icon_settings_cog = `
<svg stroke="currentColor" fill="none" stroke-width="3" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.875 6.27a2.225 2.225 0 0 1 1.125 1.948v7.284c0 .809 -.443 1.555 -1.158 1.948l-6.75 4.27a2.269 2.269 0 0 1 -2.184 0l-6.75 -4.27a2.225 2.225 0 0 1 -1.158 -1.948v-7.285c0 -.809 .443 -1.554 1.158 -1.947l6.75 -3.98a2.33 2.33 0 0 1 2.25 0l6.75 3.98h-.033"/>
    <path d="M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/>
</svg>
`,
tpi_sto_icon_settings_copy = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
</svg>
`,
tpi_sto_icon_settings_history = `
<svg stroke="currentColor" fill="none" stroke-width="2.5" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
    <path d="M3 3v5h5"/>
    <path d="M12 7v5l4 2"/>
</svg>
`,
tpi_sto_icon_settings_filter = `
<svg stroke="currentColor" fill="none" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path stroke-linecap="round" stroke-linejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/>
</svg>
`,
tpi_sto_icon_settings_animate_status =`
<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.5 6.5m-3.5 0a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0"></path>
    <path d="M2.5 21h8l-4 -7z"></path>
    <path d="M14 3l7 7"></path>
    <path d="M14 10l7 -7"></path>
    <path d="M14 14h7v7h-7z"></path>
</svg>
`,
tpi_sto_icon_settings_extra_icons = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" baseProfile="tiny" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M14.234 16.014l.554-1.104c.808-1.61.897-3.228.253-4.552-.122-.252-.277-.479-.443-.693 1.411-.619 2.402-2.026 2.402-3.664 0-2.206-1.794-4-4-4s-4 1.794-4 4c0 .783.234 1.508.624 2.126-1.696.33-2.806 1.248-2.947 1.375-.716.631-.885 1.68-.405 2.504.324.559.886.909 1.494.98l-.554 1.104c-.808 1.61-.897 3.228-.254 4.552.565 1.164 1.621 1.955 2.972 2.229.413.084.836.127 1.254.127 2.368 0 3.965-1.347 4.14-1.501.716-.63.887-1.678.407-2.503-.325-.556-.887-.909-1.497-.98zm-1.234-12.013c1.104 0 2 .896 2 2s-.896 2-2 2c-1.105 0-2-.896-2-2s.895-2 2-2zm-1.816 14.999c-.271 0-.559-.025-.854-.087-1.642-.334-2.328-1.933-1.328-3.927l1-1.995c.5-.996.47-1.63-.108-2.035-.181-.125-.431-.169-.689-.169-.577 0-1.201.214-1.201.214s1.133-1.001 2.812-1.001c.271 0 .56.025.856.087 1.64.334 2.328 1.933 1.328 3.927l-1 1.993c-.5.998-.472 1.632.106 2.035.181.126.433.169.692.169.577 0 1.2-.212 1.2-.212s-1.133 1.001-2.814 1.001z"></path>
</svg>
`,
tpi_sto_icon_settings_vertical_grid = `
<svg stroke="currentColor" fill="none" stroke-width="0" viewBox="0 0 15 15" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.6533 1.00781C13.4097 1.08461 14 1.72334 14 2.5V12.5L13.9922 12.6533C13.9205 13.3593 13.3593 13.9205 12.6533 13.9922L12.5 14H2.5L2.34668 13.9922C1.64069 13.9205 1.07949 13.3593 1.00781 12.6533L1 12.5V2.5C1 1.72334 1.59028 1.08461 2.34668 1.00781L2.5 1H12.5L12.6533 1.00781ZM2 12.5C2 12.7761 2.22386 13 2.5 13H7V10H2V12.5ZM8 13H12.5C12.7761 13 13 12.7761 13 12.5V10H8V13ZM2 6V9H7V6H2ZM8 6V9H13V6H8ZM2.5 2C2.22386 2 2 2.22386 2 2.5V5H7V2H2.5ZM8 5H13V2.5C13 2.22386 12.7761 2 12.5 2H8V5Z" fill="currentColor"/>
</svg>
`,
tpi_sto_icon_settings_row_index = `
<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <line x1="4" x2="20" y1="9" y2="9"/>
    <line x1="4" x2="20" y1="15" y2="15"/>
    <line x1="10" x2="8" y1="3" y2="21"/>
    <line x1="16" x2="14" y1="3" y2="21"/>
</svg>
`,
tpi_sto_icon_settings_hide_actions = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
    <path d="M156,128a28,28,0,1,1-28-28A28,28,0,0,1,156,128ZM48,100a28,28,0,1,0,28,28A28,28,0,0,0,48,100Zm160,0a28,28,0,1,0,28,28A28,28,0,0,0,208,100Z"></path>
</svg>
`,
tpi_sto_icon_settings_null_cells = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
    <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm0-144c-14.23,0-26,6.44-34,18.61-6.47,9.86-10,23.14-10,37.39s3.56,27.53,10,37.39c8,12.18,19.74,18.61,34,18.61s26-6.43,34-18.61c6.47-9.86,10-23.14,10-37.39s-3.56-27.53-10-37.39C154,78.44,142.23,72,128,72Zm0,96c-22.1,0-28-25.14-28-40s5.9-40,28-40,28,25.14,28,40S150.1,168,128,168Z"/>
</svg>
`,
tpi_sto_icon_settings_empty_colums = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
    <path d="M180 176h-60c-4.4 0-8 3.6-8 8v656c0 4.4 3.6 8 8 8h60c4.4 0 8-3.6 8-8V184c0-4.4-3.6-8-8-8zm724 0h-60c-4.4 0-8 3.6-8 8v656c0 4.4 3.6 8 8 8h60c4.4 0 8-3.6 8-8V184c0-4.4-3.6-8-8-8zM785.3 504.3L657.7 403.6a7.23 7.23 0 0 0-11.7 5.7V476H378v-62.8c0-6-7-9.4-11.7-5.7L238.7 508.3a7.14 7.14 0 0 0 0 11.3l127.5 100.8c4.7 3.7 11.7.4 11.7-5.7V548h268v62.8c0 6 7 9.4 11.7 5.7l127.5-100.8c3.8-2.9 3.8-8.5.2-11.4z"/>
</svg>
`,
tpi_sto_icon_settings_find_extra_data = `
<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="16"/>
    <line x1="8" y1="12" x2="16" y2="12"/>
</svg>
`,
tpi_sto_icon_calendar = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" height="14px" width="14px" xmlns="http://www.w3.org/2000/svg">
    <rect width="416" height="384" x="48" y="80" fill="none" stroke-linejoin="round" stroke-width="32" rx="48"></rect>
    <circle cx="296" cy="232" r="24"></circle>
    <circle cx="376" cy="232" r="24"></circle
    <circle cx="296" cy="312" r="24"></circle>
    <circle cx="376" cy="312" r="24"></circle>
    <circle cx="136" cy="312" r="24"></circle><circle cx="216" cy="312" r="24"></circle>
    <circle cx="136" cy="392" r="24"></circle><circle cx="216" cy="392" r="24"></circle>
    <circle cx="296" cy="392" r="24"></circle>
    <path fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M128 48v32m256-32v32"></path>
    <path fill="none" stroke-linejoin="round" stroke-width="32" d="M464 160H48"></path>
</svg>
`,
tpi_sto_icon_clock = `
<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" height="14px" width="14px" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
</svg>
`,
tpi_sto_icon_inbound = `
<svg stroke="currentColor" fill="currentColor" stroke-width=".5" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" d="M3.5 6a.5.5 0 0 0-.5.5v8a.5.5 0 0 0 .5.5h9a.5.5 0 0 0 .5-.5v-8a.5.5 0 0 0-.5-.5h-2a.5.5 0 0 1 0-1h2A1.5 1.5 0 0 1 14 6.5v8a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 14.5v-8A1.5 1.5 0 0 1 3.5 5h2a.5.5 0 0 1 0 1z"></path>
    <path fill-rule="evenodd" d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708z"></path>
</svg>
`,
tpi_sto_icon_outbound = `
<svg stroke="currentColor" fill="currentColor" stroke-width=".5" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" d="M3.5 6a.5.5 0 0 0-.5.5v8a.5.5 0 0 0 .5.5h9a.5.5 0 0 0 .5-.5v-8a.5.5 0 0 0-.5-.5h-2a.5.5 0 0 1 0-1h2A1.5 1.5 0 0 1 14 6.5v8a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 14.5v-8A1.5 1.5 0 0 1 3.5 5h2a.5.5 0 0 1 0 1z"></path>
    <path fill-rule="evenodd" d="M7.646.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 1.707V10.5a.5.5 0 0 1-1 0V1.707L5.354 3.854a.5.5 0 1 1-.708-.708z"></path>
</svg>
`,
tpi_sto_icon_DAMAGED_brak = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
	<path d="M12,21.76c-.54,0-.98-.44-.98-.98v-6.83c0-.54.44-.98.98-.98s.98.44.98.98v6.83c0,.54-.44.98-.98.98Z"></path>
    <path d="M14.93,19.81h-5.86c-.54,0-.98.44-.98.98s.44.98.98.98h5.86c.54,0,.98-.44.98-.98s-.44-.98-.98-.98Z"></path>
    <path d="M15.9,2.24h-1.55l-1.95,2.93h1.07c.36,0,.69.2.86.52.17.32.15.7-.05.99l-1.95,2.93c-.18.28-.48.44-.81.44-.18,0-.34-.07-.49-.16-.45-.3-.57-.9-.28-1.35l.98-1.42h-1.19c-.36,0-.69-.2-.86-.52-.16-.31-.14-.68.05-.98l2.28-3.38h-3.9c-1.08,0-1.95.87-1.95,1.95v4.88c0,3.24,2.62,5.86,5.86,5.86s5.86-2.62,5.86-5.86v-4.88c0-1.08-.87-1.95-1.95-1.95Z"></path>
</svg>
`,
tpi_sto_icon_DAMAGED_brak_remove = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.02,13.95v6.83c0,.54.44.98.98.98s.98-.44.98-.98v-6.39l-1.35-1.35c-.36.15-.61.5-.61.91Z"/>
    <path d="M14.93,19.81h-5.86c-.54,0-.98.44-.98.98s.44.98.98.98h5.86c.54,0,.98-.44.98-.98s-.44-.98-.98-.98Z"/>
    <path d="M17.88,9.07v-4.88c0-1.08-.87-1.95-1.95-1.95h-1.58l-1.95,2.93h1.07c.36,0,.69.2.86.52.17.32.15.7-.05.99l-1.95,2.93c-.18.28-.48.44-.81.44-.02,0-.04,0-.07-.01l3.87,3.87c1.54-1.05,2.56-2.83,2.56-4.84Z"/><path d="M10.75,8.54l.98-1.42h-1.19c-.36,0-.69-.2-.86-.52-.16-.31-.14-.68.05-.98l2.28-3.38h-3.9c-1.08,0-1.95.87-1.95,1.95v.56l4.45,4.45c-.03-.22,0-.45.14-.66Z"/><path d="M6.16,9.07c0,3.24,2.62,5.86,5.86,5.86.46,0,.91-.06,1.34-.16l-7.2-7.2v1.5Z"/>
    <rect x="-1.04" y="12.04" width="24" height="2" rx="1" ry="1" transform="translate(12.43 -3.93) rotate(45)"/>
</svg>
`,
tpi_sto_icon_DAMAGED_prebrak =`
<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"></path>
    <path d="M12 9v4"></path>
    <path d="M12 16v.01"></path>
</svg>
`,
tpi_sto_icon_ticket_TRUE = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
    <path d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"/>
</svg>
`,
tpi_sto_icon_ticket_FALSE = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
    <path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/>
</svg>
`,
tpi_sto_icon_QR_print = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M21 7.505a1.5 1.5 0 0 1-1.5 1.5h-3a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 16.5 3h3A1.5 1.5 0 0 1 21 4.5v3.005zM9 7.5V4.504a1.5 1.5 0 0 0-1.498-1.5l-3-.003A1.5 1.5 0 0 0 3 4.5V7.5A1.5 1.5 0 0 0 4.5 9h3A1.5 1.5 0 0 0 9 7.5zM5 7V5.001l2 .002V7H5zm-.502 8.004 3-.003A1.5 1.5 0 0 1 9 16.5V19.5A1.5 1.5 0 0 1 7.5 21h-3A1.5 1.5 0 0 1 3 19.5v-2.996a1.5 1.5 0 0 1 1.498-1.5zM7 19H5v-1.997l2-.002V19zM19 5v2.005h-2V5h2zm0 11a1 1 0 1 1 2 0v3.5a1.5 1.5 0 0 1-1.498 1.5l-3.5.005a1 1 0 1 1-.003-2L19 19V16zM11 4v7H4a1 1 0 1 0 0 2h8a1 1 0 0 0 1-1V4a1 1 0 1 0-2 0zm2 16a1 1 0 1 1-2 0v-4a1 1 0 1 1 2 0v4zm3-3a1 1 0 0 0 1-1v-3h3a1 1 0 1 0 0-2h-4a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1z" fill="currentColor"></path>
</svg>
`,
tpi_sto_icon_person =`
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <path fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M344 144c-3.92 52.87-44 96-88 96s-84.15-43.12-88-96c-4-55 35-96 88-96s92 42 88 96"/>
    <path fill="none" stroke-miterlimit="10" stroke-width="32" d="M256 304c-87 0-175.3 48-191.64 138.6C62.39 453.52 68.57 464 80 464h352c11.44 0 17.62-10.48 15.65-21.4C431.3 352 343 304 256 304z"/>
</svg>
`,
tpi_sto_icon_pvz =`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
    <path d="M31.46,26.24V5.76l-15.46,5.76v20.48l15.46-5.76ZM17.7,27.11c3.41.69,8.74-1.22,12.06-4.54v-1.8c-3.34,3.52-8.71,5.25-12.06,4.54v1.8ZM21.81,17.73l1.1-.41-2.47-5.11-2.47,6.97,1.1-.41v4.83l2.74-1.03v-4.83ZM28.39,15.25l1.1-.41-2.47-5.11-2.47,6.97,1.1-.41v4.83l2.74-1.03v-4.83Z" fill="#fc4714" fill-rule="evenodd"/>
    <path d="M31.46,5.76L16,0,.54,5.76l15.46,5.76,15.46-5.76Z" fill="#ff7751"/>
    <path d="M17.7,27.11c3.41.69,8.74-1.22,12.06-4.54v-1.8c-3.34,3.52-8.71,5.25-12.06,4.54v1.8ZM21.81,17.73l1.1-.41-2.47-5.11-2.47,6.97,1.1-.41v4.83l2.74-1.03v-4.83Z" fill="#fff" fill-rule="evenodd"/>
    <path d="M29.49,14.84l-1.1.41v4.83l-2.74,1.03v-4.83l-1.1.41,2.47-6.97,2.47,5.11Z" fill="#fff"/>
    <path d="M.54,5.76v20.48l5.63,2.1,9.83,3.66V11.52L.54,5.76Z" fill="#e13100"/>
</svg>
`;

//! ТИП грузоместа
//! ТИП грузоместа
//! ТИП грузоместа
const tpi_sto_icon_TYPE_place = `
<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" height="14px" width="14px" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"></path><path d="m7.5 4.27 9 5.15"></path>
</svg>
`,
tpi_sto_icon_TYPE_pallet = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 640 512" xmlns="http://www.w3.org/2000/svg">
    <path d="M144 256h352c8.8 0 16-7.2 16-16V16c0-8.8-7.2-16-16-16H384v128l-64-32-64 32V0H144c-8.8 0-16 7.2-16 16v224c0 8.8 7.2 16 16 16zm480 128c8.8 0 16-7.2 16-16v-32c0-8.8-7.2-16-16-16H16c-8.8 0-16 7.2-16 16v32c0 8.8 7.2 16 16 16h48v64H16c-8.8 0-16 7.2-16 16v32c0 8.8 7.2 16 16 16h608c8.8 0 16-7.2 16-16v-32c0-8.8-7.2-16-16-16h-48v-64h48zm-336 64H128v-64h160v64zm224 0H352v-64h160v64z"/>
</svg>
`,
tpi_sto_icon_TYPE_emptyLot = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
    <path d="M369.9 97.9L286 14C277 5 264.8-.1 252.1-.1H48C21.5 0 0 21.5 0 48v416c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V131.9c0-12.7-5.1-25-14.1-34zM332.1 128H256V51.9l76.1 76.1zM48 464V48h160v104c0 13.3 10.7 24 24 24h104v288H48z"/>
</svg>
`,
tpi_sto_icon_TYPE_batch = `
<svg stroke="currentColor" fill="currentColor" stroke-width="1" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.37,17.65a16.777,16.777,0,0,0-2.01-5.54,17.037,17.037,0,0,0-3.74-4.55l-.1-.08a.121.121,0,0,1-.02-.15l1.49-2.59a1.12,1.12,0,0,0,0-1.12,1.092,1.092,0,0,0-.97-.55H8.98a1.1,1.1,0,0,0-.97.55,1.12,1.12,0,0,0,0,1.12l1.5,2.59a.124.124,0,0,1-.03.15l-.09.08A17.327,17.327,0,0,0,3.63,17.65a4.051,4.051,0,0,0-.04.48,2.8,2.8,0,0,0,2.8,2.8H17.62a2.782,2.782,0,0,0,2.13-.99A2.834,2.834,0,0,0,20.37,17.65ZM8.88,4.24a.1.1,0,0,1,0-.12.106.106,0,0,1,.1-.05h6.04a.143.143,0,0,1,.11.05.163.163,0,0,1,0,.12l-1.59,2.8H10.46Zm5.09,4.08a16.436,16.436,0,0,1,5.42,9.5,1.817,1.817,0,0,1-.4,1.47,1.786,1.786,0,0,1-1.37.64H6.39a1.805,1.805,0,0,1-1.8-1.8,1.628,1.628,0,0,1,.03-.31,16.286,16.286,0,0,1,5.42-9.5l.32-.28h3.28Z"></path>
</svg>
`,
tpi_sto_icon_TYPE_tot = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 3H4a2 2 0 0 0-2 2v2a2 2 0 0 0 1 1.72V19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.72A2 2 0 0 0 22 7V5a2 2 0 0 0-2-2zM4 5h16v2H4zm1 14V9h14v10z"></path>
    <path d="M8 11h8v2H8z"></path>
</svg>
`,
tpi_sto_icon_TYPE_polybox = `
<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
    <line x1="12" y1="22.08" x2="12" y2="12"/>
</svg>
`,
tpi_sto_icon_TYPE_anomaly = `
<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.875 6.27a2.225 2.225 0 0 1 1.125 1.948v7.284c0 .809 -.443 1.555 -1.158 1.948l-6.75 4.27a2.269 2.269 0 0 1 -2.184 0l-6.75 -4.27a2.225 2.225 0 0 1 -1.158 -1.948v-7.285c0 -.809 .443 -1.554 1.158 -1.947l6.75 -3.98a2.33 2.33 0 0 1 2.25 0l6.75 3.98h-.033"/>
    <path d="M10 16v-6a2 2 0 1 1 4 0v6"/>
    <path d="M10 13h4"/>
</svg>
`,
tpi_sto_icon_TYPE_cart = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" version="1.2" baseProfile="tiny" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.756 5.345c-.191-.219-.466-.345-.756-.345h-13.819l-.195-1.164c-.08-.482-.497-.836-.986-.836h-2.25c-.553 0-1 .447-1 1s.447 1 1 1h1.403l1.86 11.164.045.124.054.151.12.179.095.112.193.13.112.065c.116.047.238.075.367.075h11.001c.553 0 1-.447 1-1s-.447-1-1-1h-10.153l-.166-1h11.319c.498 0 .92-.366.99-.858l1-7c.041-.288-.045-.579-.234-.797zm-1.909 1.655l-.285 2h-3.562v-2h3.847zm-4.847 0v2h-3v-2h3zm0 3v2h-3v-2h3zm-4-3v2h-3l-.148.03-.338-2.03h3.486zm-2.986 3h2.986v2h-2.653l-.333-2zm7.986 2v-2h3.418l-.285 2h-3.133z"/>
    <circle cx="8.5" cy="19.5" r="1.5"/>
    <circle cx="17.5" cy="19.5" r="1.5"/>
</svg>
`,
tpi_sto_icon_TYPE_clientReturn = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <path d="M105.1 202.6c7.7-21.8 20.2-42.3 37.8-59.8c62.5-62.5 163.8-62.5 226.3 0L386.3 160 352 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l111.5 0c0 0 0 0 0 0l.4 0c17.7 0 32-14.3 32-32l0-112c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 35.2L414.4 97.6c-87.5-87.5-229.3-87.5-316.8 0C73.2 122 55.6 150.7 44.8 181.4c-5.9 16.7 2.9 34.9 19.5 40.8s34.9-2.9 40.8-19.5zM39 289.3c-5 1.5-9.8 4.2-13.7 8.2c-4 4-6.7 8.8-8.1 14c-.3 1.2-.6 2.5-.8 3.8c-.3 1.7-.4 3.4-.4 5.1L16 432c0 17.7 14.3 32 32 32s32-14.3 32-32l0-35.1 17.6 17.5c0 0 0 0 0 0c87.5 87.4 229.3 87.4 316.7 0c24.4-24.4 42.1-53.1 52.9-83.8c5.9-16.7-2.9-34.9-19.5-40.8s-34.9 2.9-40.8 19.5c-7.7 21.8-20.2 42.3-37.8 59.8c-62.5 62.5-163.8 62.5-226.3 0l-.1-.1L125.6 352l34.4 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L48.4 288c-1.6 0-3.2 .1-4.8 .3s-3.1 .5-4.6 1z"/>
</svg>
`,
tpi_sto_icon_TYPE_zasyl = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path fill="none" d="M0 0h24v24H0z"/>
    <path d="m3 8.41 9 9 7-7V15h2V7h-8v2h4.59L12 14.59 4.41 7z"/>
</svg>
`,
tpi_sto_icon_TYPE_UNKNOWN = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <path d="M256 8C119.043 8 8 119.083 8 256c0 136.997 111.043 248 248 248s248-111.003 248-248C504 119.083 392.957 8 256 8zm0 448c-110.532 0-200-89.431-200-200 0-110.495 89.472-200 200-200 110.491 0 200 89.471 200 200 0 110.53-89.431 200-200 200zm107.244-255.2c0 67.052-72.421 68.084-72.421 92.863V300c0 6.627-5.373 12-12 12h-45.647c-6.627 0-12-5.373-12-12v-8.659c0-35.745 27.1-50.034 47.579-61.516 17.561-9.845 28.324-16.541 28.324-29.579 0-17.246-21.999-28.693-39.784-28.693-23.189 0-33.894 10.977-48.942 29.969-4.057 5.12-11.46 6.071-16.666 2.124l-27.824-21.098c-5.107-3.872-6.251-11.066-2.644-16.363C184.846 131.491 214.94 112 261.794 112c49.071 0 101.45 38.304 101.45 88.8zM298 368c0 23.159-18.841 42-42 42s-42-18.841-42-42 18.841-42 42-42 42 18.841 42 42z"/>
</svg>
`
//! ТИП грузоместа •○• END
//! ТИП грузоместа •○• END
//! ТИП грузоместа •○• END

//? Статус грузоместа
//? Статус грузоместа
//? Статус грузоместа

const tpi_sto_icon_STATUS_waiting_accept = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
    <path d="M368 48h4c6.627 0 12-5.373 12-12V12c0-6.627-5.373-12-12-12H12C5.373 0 0 5.373 0 12v24c0 6.627 5.373 12 12 12h4c0 80.564 32.188 165.807 97.18 208C47.899 298.381 16 383.9 16 464h-4c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h360c6.627 0 12-5.373 12-12v-24c0-6.627-5.373-12-12-12h-4c0-80.564-32.188-165.807-97.18-208C336.102 213.619 368 128.1 368 48zM64 48h256c0 101.62-57.307 184-128 184S64 149.621 64 48zm256 416H64c0-101.62 57.308-184 128-184s128 82.38 128 184z"/>
</svg>
`,
tpi_sto_icon_STATUS_accepte = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-111 111-47-47c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l64 64c9.4 9.4 24.6 9.4 33.9 0L369 209z"/>
</svg>
`,
tpi_sto_icon_STATUS_sorted = `
<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 3 4 7l4 4"/>
    <path d="M4 7h16"/>
    <path d="m16 21 4-4-4-4"/>
    <path d="M20 17H4"/>
</svg>
`,
tpi_sto_icon_STATUS_hran = `
<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"/>
    <path d="M6 18h12"/>
    <path d="M6 14h12"/>
    <rect width="12" height="12" x="6" y="10"/>
</svg>
`,
tpi_sto_icon_STATUS_ready = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 511.25 511.25">
    <path d="M255.63,155.35v100.28M255.63,355.9h.25M481.25,255.63c0,124.61-101.02,225.63-225.63,225.63S30,380.24,30,255.63,131.02,30,255.63,30s225.63,101.02,225.63,225.63Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="60"/>
</svg>
`,
tpi_sto_icon_STATUS_shipped = `
<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/>
    <path d="M15 18H9"/>
    <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/>
    <circle cx="17" cy="18" r="2"/>
    <circle cx="7" cy="18" r="2"/>
</svg>
`,
tpi_sto_icon_STATUS_consolidated = `
<svg stroke="currentColor" fill="currentColor" stroke-width=".5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.063 1.456a1.749 1.749 0 0 1 1.874 0l8.383 5.316a1.751 1.751 0 0 1 0 2.956l-8.383 5.316a1.749 1.749 0 0 1-1.874 0L2.68 9.728a1.751 1.751 0 0 1 0-2.956Zm1.071 1.267a.25.25 0 0 0-.268 0L3.483 8.039a.25.25 0 0 0 0 .422l8.383 5.316a.25.25 0 0 0 .268 0l8.383-5.316a.25.25 0 0 0 0-.422Z"></path>
    <path d="M1.867 12.324a.75.75 0 0 1 1.035-.232l8.964 5.685a.25.25 0 0 0 .268 0l8.964-5.685a.75.75 0 0 1 .804 1.267l-8.965 5.685a1.749 1.749 0 0 1-1.874 0l-8.965-5.685a.75.75 0 0 1-.231-1.035Z"></path>
    <path d="M1.867 16.324a.75.75 0 0 1 1.035-.232l8.964 5.685a.25.25 0 0 0 .268 0l8.964-5.685a.75.75 0 0 1 .804 1.267l-8.965 5.685a1.749 1.749 0 0 1-1.874 0l-8.965-5.685a.75.75 0 0 1-.231-1.035Z"></path>
</svg>
`,
tpi_sto_icon_STATUS_canceled = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/>
</svg>
`,
tpi_sto_icon_STATUS_deleted = `
<svg stroke="currentColor" fill="none" stroke-width="0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M17 5V4C17 2.89543 16.1046 2 15 2H9C7.89543 2 7 2.89543 7 4V5H4C3.44772 5 3 5.44772 3 6C3 6.55228 3.44772 7 4 7H5V18C5 19.6569 6.34315 21 8 21H16C17.6569 21 19 19.6569 19 18V7H20C20.5523 7 21 6.55228 21 6C21 5.44772 20.5523 5 20 5H17ZM15 4H9V5H15V4ZM17 7H7V18C7 18.5523 7.44772 19 8 19H16C16.5523 19 17 18.5523 17 18V7Z" fill="currentColor"/>
    <path d="M9 9H11V17H9V9Z" fill="currentColor"/>
    <path d="M13 9H15V17H13V9Z" fill="currentColor"/>
</svg>
`;
//? Статус грузоместа •○• END
//? Статус грузоместа •○• END
//? Статус грузоместа •○• END

//D- Статус textarea
//D- Статус textarea
//D- Статус textarea

const tpi_sto_icon_status_FOUND = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-111 111-47-47c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l64 64c9.4 9.4 24.6 9.4 33.9 0L369 209z"/>
</svg>
`,
tpi_sto_icon_status_NO_DATA = `
<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 512 512">
    <path d="M256,0C114.62,0,0,114.62,0,256s114.62,256,256,256,256-114.62,256-256S397.38,0,256,0ZM256,464c-114.88,0-208-93.12-208-208S141.12,48,256,48s208,93.12,208,208-93.12,208-208,208Z"/>
    <line x1="79.47" y1="432.53" x2="432.53" y2="79.47" stroke="currentColor" stroke-miterlimit="10" stroke-width="50"/>
</svg>
`,
tpi_sto_icon_status_NEW_DATA = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
    <path d="M256,160c-53.02,0-96,42.98-96,96s42.98,96,96,96,96-42.98,96-96-42.98-96-96-96ZM256,160c-53.02,0-96,42.98-96,96s42.98,96,96,96,96-42.98,96-96-42.98-96-96-96ZM256,160c-53.02,0-96,42.98-96,96s42.98,96,96,96,96-42.98,96-96-42.98-96-96-96Z"/>
</svg>
`,
tpi_sto_icon_status_SEARCHING = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <path d="M464 256A208 208 0 1 0 48 256a208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256z"></path>
</svg>
`,
tpi_sto_icon_status_SEARCHING_SECOND = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <path d="M256 56c110.532 0 200 89.451 200 200 0 110.532-89.451 200-200 200-110.532 0-200-89.451-200-200 0-110.532 89.451-200 200-200m0-48C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm0 168c-44.183 0-80 35.817-80 80s35.817 80 80 80 80-35.817 80-80-35.817-80-80-80z"/>
</svg>
`,
tpi_sto_icon_status_MULTIPLE = `
<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <path d="M464 256A208 208 0 1 1 48 256a208 208 0 1 1 416 0zM0 256a256 256 0 1 0 512 0A256 256 0 1 0 0 256zM294.6 151.2c-4.2-4.6-10.1-7.2-16.4-7.2C266 144 256 154 256 166.3l0 41.7-96 0c-17.7 0-32 14.3-32 32l0 32c0 17.7 14.3 32 32 32l96 0 0 41.7c0 12.3 10 22.3 22.3 22.3c6.2 0 12.1-2.6 16.4-7.2l84-91c3.5-3.8 5.4-8.7 5.4-13.9s-1.9-10.1-5.4-13.9l-84-91z"/>
</svg>
`;
let tpi_sto_prevLines = [];

//D- Статус textarea •○• END
//D- Статус textarea •○• END
//D- Статус textarea •○• END

(function() {
    'use strict';

    //! Конфигурация
    const TARGET_PATH = '/orders/stroke-to-orders-v2';
    const BLOCK_SELECTOR = '.tpi-sto--content-section';
    const APP_SELECTOR = '#app';
    const HEADER_SELECTOR = '.p-layout__header-wrapper';
    const CONTENT_SELECTOR = '.p-layout__content';

    let hiddenApp = null;
    let hiddenHeader = null;

    function isTargetPage() {
        return location.pathname.includes(TARGET_PATH);
    }

    function addTurboBlock() {
        if (document.querySelector(BLOCK_SELECTOR)) return;

        const app = document.querySelector(APP_SELECTOR);
        const header = document.querySelector(HEADER_SELECTOR);
        if (app && app.style.display !== 'none') {
            app.remove()
            hiddenApp = app;
        }
        if (header && header.style.display !== 'none') {
            header.style.display = 'none';
            hiddenHeader = header;
        }

        const overlay = document.createElement('div');
        overlay.className = BLOCK_SELECTOR.slice(1);
        overlay.innerHTML = /*html*/`
            <div class="tpi-sto--section" style="height: fit-content;">
                <div class="tpi-sto--section-title">
                    <p>Строки в заказы <span class="tpi-sto-new-version">v2</span></p>
                    <a class="tpi-sto--old-version-link" href="https://logistics.market.yandex.ru/sorting-center/21972131/sortables?turboPI-Text-to-Orders&sortableBarcode=turboPI-Text-to-Orders&pageSize=50" target="_blank">
                        <icon>${tpi_sto_change_version}</icon>
                        Старая версия
                    </a>
                </div>
            </div>
            <div class="tpi-sto--section-block" tpi-sto-current-state="default" tpi-sto-animate-state="default">
                <div class="tpi-sto--floating-expandable-section">
                    <div class="tpi-sto--section-wrapper tpi-sto--floating-search-wrapper">
                        <div class="tpi-sto--section-wrapper-title tpi-sto--floating-wrapper-title">
                            <p>Данные поиска</p>
                            <div class="tpi-sto--switch-controls-wrapper">
                                <button class="tpi-sto--switch-size-window-switch" tpi-sto-current-state="unmarked">
                                    ${tpi_sto_icon_decrease}
                                </button>
                                <button class="tpi-sto--switch-pin-floating-window-switch">
                                    ${tpi_sto_icon_pin}
                                </button>
                            </div>
                        </div>
                        <div class="tpi-sto--section-wrapper-item tpi-sto--odrder-searh-data-wrapper" tpi-sto-current-state="visible">
                            <div class="tpi-sto--odrder-status-visibility-container">
                                <button class="tpi-sto--odrder-status-switch-visibility">
                                    Скрыть статусы
                                </button>
                            </div>
                            <div class="tpi-sto--odrder-searh-data-container">
                                <div class="tpi-sto--textarea-status">
                                    <ul class="tpi-sto--textarea-status-ul">
                                        <li class="tpi-sto--textarea-status-list" tpi-status-list-id="new data">
                                            <p class="tpi-sto--textarea-status-index">1</p>
                                            <icon class="tpi-sto--textarea-status-icon">${tpi_sto_icon_status_NEW_DATA}</icon>
                                        </li>
                                        <li class="tpi-sto--textarea-status-list" tpi-status-list-id="searching">
                                            <p class="tpi-sto--textarea-status-index">2</p>
                                            <icon class="tpi-sto--textarea-status-icon">${tpi_sto_icon_status_SEARCHING}</icon>
                                        </li>
                                        <li class="tpi-sto--textarea-status-list" tpi-status-list-id="searching second">
                                            <p class="tpi-sto--textarea-status-index">3</p>
                                            <icon class="tpi-sto--textarea-status-icon">${tpi_sto_icon_status_SEARCHING_SECOND}</icon>
                                        </li>
                                        <li class="tpi-sto--textarea-status-list" tpi-status-list-id="found">
                                            <p class="tpi-sto--textarea-status-index">4</p>
                                            <icon class="tpi-sto--textarea-status-icon">${tpi_sto_icon_status_FOUND}</icon>
                                        </li>
                                        <li class="tpi-sto--textarea-status-list" tpi-status-list-id="no data">
                                            <p class="tpi-sto--textarea-status-index">5</p>
                                            <icon class="tpi-sto--textarea-status-icon">${tpi_sto_icon_status_NO_DATA}</icon>
                                        </li>
                                        <li class="tpi-sto--textarea-status-list" tpi-status-list-id="multiple">
                                            <p class="tpi-sto--textarea-status-index">6</p>
                                            <icon class="tpi-sto--textarea-status-icon">${tpi_sto_icon_status_MULTIPLE}</icon>
                                        </li>
                                    </ul>
                                </div>
                                <textarea class="tpi--sto-textarea-data-container" spellcheck="false"></textarea>
                            </div>
                        </div>
                        <div class="tpi-sto--section-wrapper-item tpi-sto--odrder-searh-actions-wrapper">
                            <button class="tpi-sto--start-searching" tpi-sto-serach-button-state="static">
                                <div class="tpi-sto--start-searching-progress-bar"></div>
                                <icon class="tpi-sto--start-searching-icon-wrapper">
                                    ${tpi_sto_icon_search_static}
                                    ${tpi_sto_icon_search_loading}
                                </icon>
                                <p>Найти</p>
                            </button>
                            <button class="tpi-sto--stop-searching">
                                <p>Стоп</p>
                            </button>
                        </div>
                        <div class="tpi-sto--section-wrapper-item tpi-sto--odrder-copy-actions-wrapper">
                            <button class="tpi-sto--copy-order-data" tpi-sto-copy-type="default">
                                <icon class="tpi-sto--copy-order-data-icon-wrapper">
                                    ${tpi_sto_icon_copy}
                                </icon>
                                <p>Копировать</p>
                            </button>
                            <button class="tpi-sto--copy-order-data" tpi-sto-copy-type="mono">
                                <icon class="tpi-sto--copy-order-data-icon-wrapper">
                                    ${tpi_sto_icon_copy_mono}
                                </icon>
                                <p>Моно</p>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="tpi-sto--main-section-wrapper">
                    <div class="tpi-sto--search-settings-container">
                        <div class="tpi-sto--settings-menu-dropdown" tpi-sto-current-state="hidden">
                            <button class="tpi-sto--settings-menu-item" tpi-sto-menu-item="table-settings" tpi-sto-menu-item-state="active">
                                <icon class="tpi-sto--settings-menu-item-icon">${tpi_sto_icon_settings_cog}</icon>
                                <p>Настройки таблицы</p>
                            </button>
                            <button class="tpi-sto--settings-menu-item" tpi-sto-menu-item="copy-data">
                                <icon class="tpi-sto--settings-menu-item-icon">${tpi_sto_icon_settings_copy}</icon>
                                <p>Копирование данных</p>
                            </button>
                            <button class="tpi-sto--settings-menu-item" tpi-sto-menu-item="search-history">
                                <icon class="tpi-sto--settings-menu-item-icon">${tpi_sto_icon_settings_history}</icon>
                                <p>История поиска</p>
                            </button>
                            <button class="tpi-sto--settings-menu-item" tpi-sto-menu-item="search-filter">
                                <icon class="tpi-sto--settings-menu-item-icon">${tpi_sto_icon_settings_filter}</icon>
                                <p>Фильтр поиска</p>
                            </button>
                        </div>
                        <div class="tpi-sto--section-wrapper tpi-sto--search-settings-wrapper" tpi-sto-settings-setcion-type="table-settings">
                            <div class="tpi-sto--section-wrapper-title tpi-sto--setings-title-wrapper">
                                <div class="tpi-sto--setings-title" tpi-sto-current-state="closed" tpi-sto-current-style="table-settings">
                                    <icon>${tpi_sto_icon_settings_cog}</icon>
                                    <p>Настройки таблицы</p>
                                    <icon class="tpi-sto--icon-small">${tpi_sto_icon_pin_chevron_down}</icon>
                                </div>
                                <div class="tpi-sto--section-settings">
                                    <button class="tpi-sto--settings-switch-pin-sticky" tpi-sto-current-state="marked">
                                        ${tpi_sto_icon_pin}
                                    </button>
                                    <button class="tpi-sto--settings-toggle" tpi-sto-current-state="visible">
                                        ${tpi_sto_icon_pin_chevron_up}
                                    </button>
                                </div>
                            </div>
                            <div class="tpi-sto--section-wrapper-item tpi-sto-settings-container" tpi-sto-panel="table-settings" tpi-sto-panel-state="visible">
                                <div class="tpi-sto--settings-arrow" tpi-sto-settings-move="left">
                                    ${tpiIcon_settings_arrowChevron_left}
                                </div>
                                <div class="tpi-sto--settings-arrow" tpi-sto-settings-move="right">
                                    ${tpiIcon_settings_arrowChevron_right}
                                </div>
                                <div class="tpi-sto--settings-block">
                                    <label for="tpi-sto--settings-option-1" class="tpi-sto--settiings-option" tpi-tooltip-data="Включить/Отключить анимацию иконок расширенного статуса">
                                        <input type="checkbox" id="tpi-sto--settings-option-1" checked>
                                        <div class="tpi-sto--settings-option-body"></div>
                                        <p class="tpi-sto--settings-option-description">Анимация статусов</p>
                                        <i class="tpi-sto--settings-option-icon">
                                            ${tpi_sto_icon_settings_animate_status}
                                        </i>
                                    </label>
                                    <label for="tpi-sto--settings-option-3" class="tpi-sto--settiings-option" tpi-tooltip-data="Включить/Отключить эффект жидко стекла на заднем фоне плавающих окон">
                                        <input type="checkbox" id="tpi-sto--settings-option-3" checked>
                                        <div class="tpi-sto--settings-option-body"></div>
                                        <p class="tpi-sto--settings-option-description">Жидкое стекло</p>
                                        <i class="tpi-sto--settings-option-icon">
                                            ${tpiIcon_settings_liquidGalss}
                                        </i>
                                    </label>
                                    <label for="tpi-sto--settings-option-4" class="tpi-sto--settiings-option" tpi-tooltip-data="Включить/Отключить дополнительные иконки">
                                        <input type="checkbox" id="tpi-sto--settings-option-4" checked>
                                        <div class="tpi-sto--settings-option-body"></div>
                                        <p class="tpi-sto--settings-option-description">Доп. иконки</p>
                                        <i class="tpi-sto--settings-option-icon">
                                            ${tpi_sto_icon_settings_extra_icons}
                                        </i>
                                    </label>
                                    <label for="tpi-sto--settings-option-5" class="tpi-sto--settiings-option" tpi-tooltip-data="Включить/Отключить дополнительную сетку таблицы">
                                        <input type="checkbox" id="tpi-sto--settings-option-5">
                                        <div class="tpi-sto--settings-option-body"></div>
                                        <p class="tpi-sto--settings-option-description">Доп. сетка</p>
                                        <i class="tpi-sto--settings-option-icon">
                                            ${tpi_sto_icon_settings_vertical_grid}
                                        </i>
                                    </label>
                                    <label for="tpi-sto--settings-option-6" class="tpi-sto--settiings-option" tpi-tooltip-data="Спрятать/Показать дополнительные опции копирования номера заказа и скачивание файла сканлога">
                                        <input type="checkbox" id="tpi-sto--settings-option-6">
                                        <div class="tpi-sto--settings-option-body"></div>
                                        <p class="tpi-sto--settings-option-description">Спрятать опции</p>
                                        <i class="tpi-sto--settings-option-icon">
                                            ${tpi_sto_icon_settings_hide_actions}
                                        </i>
                                    </label>
                                    <label for="tpi-sto--settings-option-7" class="tpi-sto--settiings-option" tpi-tooltip-data="Заменять пустые ячейки на null">
                                        <input type="checkbox" id="tpi-sto--settings-option-7" checked>
                                        <div class="tpi-sto--settings-option-body"></div>
                                        <p class="tpi-sto--settings-option-description">Ячейки null</p>
                                        <i class="tpi-sto--settings-option-icon">
                                            ${tpi_sto_icon_settings_null_cells}
                                        </i>
                                    </label>
                                    <label for="tpi-sto--settings-option-8" class="tpi-sto--settiings-option" tpi-tooltip-data="Спрятать/Показать пустые столбцы">
                                        <input type="checkbox" id="tpi-sto--settings-option-8" checked>
                                        <div class="tpi-sto--settings-option-body"></div>
                                        <p class="tpi-sto--settings-option-description">Скрыть пустые</p>
                                        <i class="tpi-sto--settings-option-icon">
                                            ${tpi_sto_icon_settings_empty_colums}
                                        </i>
                                    </label>
                                    <label for="tpi-sto--settings-option-9" class="tpi-sto--settiings-option" tpi-tooltip-data="Спрятать/Показать номер строки в таблице">
                                        <input type="checkbox" id="tpi-sto--settings-option-9" checked>
                                        <div class="tpi-sto--settings-option-body"></div>
                                        <p class="tpi-sto--settings-option-description">Индекс строки</p>
                                        <i class="tpi-sto--settings-option-icon">
                                            ${tpi_sto_icon_settings_row_index}
                                        </i>
                                    </label>
                                    <label for="tpi-sto--settings-option-10" class="tpi-sto--settiings-option" tpi-tooltip-data="Искать/Не искать дополнительные данные об отгрузках в таблице">
                                        <input type="checkbox" id="tpi-sto--settings-option-10" checked>
                                        <div class="tpi-sto--settings-option-body"></div>
                                        <p class="tpi-sto--settings-option-description">Поиск доп. данных</p>
                                        <i class="tpi-sto--settings-option-icon">
                                            ${tpi_sto_icon_settings_find_extra_data}
                                        </i>
                                    </label>
                                </div>
                            </div>
                            <div class="tpi-sto--section-wrapper-item tpi-sto-settings-container tpi-sto--copy-settings-container"
                                tpi-sto-panel="copy-data" tpi-sto-panel-state="hidden">

                                <label class="tpi-sto--copy-format-option-control">
                                    <input type="checkbox" class="tpi-sto--copy-format-option-control-input">
                                    <p class="tpi-sto--copy-format-option-control-title">Метод копирования:</p>
                                    <div class="tpi-sto--copy-format-option-control-body">
                                        <div class="tpi-sto--copy-format-option-control-dot"></div>
                                        <div class="tpi-sto--copy-format-option-control-icons-wrapper">
                                            <i class="tpi-sto--copy-format-option-control-icon">${tpi_sto_icon_copy}</i>
                                            <i class="tpi-sto--copy-format-option-control-icon">${tpi_sto_icon_copy_mono}</i>
                                        </div>
                                    </div>
                                </label>

                                <div class="tpi-sto--copy-settings-scroll-area" tpi-current-state="default">
                                    <div class="tpi-sto--settings-block">
                                        <button class="tpi-sto--copy-format-option" tpi-sto-copy-format="order" tpi-sto-copy-style="default" tpi-sto-copy-format-state="active">
                                            <i class="tpi-sto--copy-format-icon">${tpi_sto_icon_copy}</i>
                                            <p class="tpi-sto--copy-format-description">Номер заказа</p>
                                        </button>
                                        <button class="tpi-sto--copy-format-option" tpi-sto-copy-format="barcode" tpi-sto-copy-style="default">
                                            <i class="tpi-sto--copy-format-icon">${tpi_sto_icon_QR_print}</i>
                                            <p class="tpi-sto--copy-format-description">Код грузоместа</p>
                                        </button>
                                        <button class="tpi-sto--copy-format-option" tpi-sto-copy-format="order-barcode">
                                            <i class="tpi-sto--copy-format-icon">${tpi_sto_icon_copy}</i>
                                            <p class="tpi-sto--copy-format-description">Закза (Грузоместо)</p>
                                        </button>
                                        <button class="tpi-sto--copy-format-option" tpi-sto-copy-format="order-barcode-quoted">
                                            <i class="tpi-sto--copy-format-icon">${tpi_sto_icon_copy}</i>
                                            <p class="tpi-sto--copy-format-description">\`Закза\` (\`Грузоместо\`)</p>
                                        </button>
                                    </div>
                                    <div class="tpi-sto--settings-arrow" tpi-sto-settings-move="left">
                                        ${tpiIcon_settings_arrowChevron_left}
                                    </div>
                                    <div class="tpi-sto--settings-arrow" tpi-sto-settings-move="right">
                                        ${tpiIcon_settings_arrowChevron_right}
                                    </div>
                                </div>
                            </div>
                            <div class="tpi-sto--section-wrapper-item tpi-sto-settings-container" tpi-sto-panel="search-history" tpi-sto-panel-state="hidden">
                                <div class="tpi-sto--settings-panel-placeholder">
                                    <p>История поиска — раздел в разработке</p>
                                </div>
                            </div>
                            <div class="tpi-sto--section-wrapper-item tpi-sto-settings-container" tpi-sto-panel="search-filter" tpi-sto-panel-state="hidden">
                                <div class="tpi-sto--settings-panel-placeholder">
                                    <p>Фильтр поиска — раздел в разработке</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="tpi-sto--table-wrapper">
                        <table class="tpi-sto--table-data-output">
                            ${tpi_sto_thead_preset}
                            <tbody class="tpi-sto--table-tbody-wrapper"></tbody>
                        </table>
                        <div class="tpi-sto--section-wrapper tpi-sto--section-welcome-message">
                            <div class="tpi-sto--section-welcome-message-wrapper">
                                <icon class="tpi-sto--section-welcome-message-icon"></icon>
                                <h1 class="tpi-sto--section-welcome-message-title">В ожидание поиска</h1>
                                <p class="tpi-sto--section-welcome-message-description">Вставьте заказы в поле ввода и нажмите кнопку «Найти», чтобы отобразить таблицу грузомест</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            ${tpi_sto_liquid_glass_svg}
        `

        const content = document.querySelector(CONTENT_SELECTOR);
        if (content) {
            content.appendChild(overlay);
            content.classList.add('tpi-sto--custom-fulPage')
        }

        if (typeof callTurboPI__once === 'function') callTurboPI__once();
        else console.log('[💥] callTurboPI__once не найдена');

        if (typeof addTurboPiTitle === 'function') addTurboPiTitle();
        else console.log('[💥] addTurboPiTitle не найдена');

        if (typeof tpi_listener_stroke_to_orders_v2 === 'function') tpi_listener_stroke_to_orders_v2();
        else console.log('[💥] tpi_listener_stroke_to_orders_v2 не найдена');

        if (typeof addToastContainer === 'function') addToastContainer();
        else console.log('[💥] addToastContainer не найдена');

        if (typeof tpiNotification !== 'undefined' && tpiNotification.show) {
            setTimeout(() => {
                tpiNotification.show('Заголовок', 'info', 'Описание');
            }, 100);
        } else {
            console.log('[💥] tpiNotification недоступен');
        }

        document.title = 'Строки в заказы v2';
    }

    function removeTurboBlock() {
        const block = document.querySelector(BLOCK_SELECTOR);
        if (block) block.remove();

        if (hiddenApp) {
            hiddenApp.style.display = '';
            hiddenApp = null;
        }
        if (hiddenHeader) {
            hiddenHeader.style.display = '';
            hiddenHeader = null;
        }
        if (document.title === 'Строки в заказы v2') {
            document.title = 'Яндекс Маркет';
        }
    }

    function handleUrlChange() {
        if (isTargetPage()) {
            addTurboBlock();
        } else {
            removeTurboBlock();
        }
    }

    //! ! ! Инициализация
    function tpi_sto_init() {
        tpi_sto_injectFontStyles(); 
        handleUrlChange();

        let lastPathname = location.pathname;
        const observer = new MutationObserver(() => {
            if (lastPathname !== location.pathname) {
                lastPathname = location.pathname;
                handleUrlChange();
            }
        });
        observer.observe(document, { subtree: true, childList: true });

        window.addEventListener('popstate', handleUrlChange);

        const originalPush = history.pushState;
        const originalReplace = history.replaceState;
        history.pushState = function() {
            originalPush.apply(this, arguments);
            handleUrlChange();
        };
        history.replaceState = function() {
            originalReplace.apply(this, arguments);
            handleUrlChange();
        };
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', tpi_sto_init);
    } else {
        tpi_sto_init();
    }
})();

function tpi_sto_injectFontStyles() {
    if (document.querySelector('style.tpi-sto-FONT')) return;

    const style = document.createElement('style');
    style.className = 'tpi-sto-FONT';
    style.textContent = `
        .tpi-sto--content-section * {
            font-family: 'Roboto', Helvetica, Arial, sans-serif !important;
            -webkit-font-smoothing: antialiased !important;
            -moz-osx-font-smoothing: grayscale !important;
            font-variant-ligatures: none !important;
            text-rendering: optimizeLegibility !important;
        }
    `;
    document.head.appendChild(style);
}

// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

function tpi_listener_stroke_to_orders_v2(){
    tpi_sto_switchFloatingTextareaPin()
    tpi_sto_grabAndDrag_floatingWindow()
    tpi_sto_changeStatusVisibility()
    tpi_sto_changeFloatingWindowSize()
    tpi_sto_settingsOverflowControl()
    tpi_sto_settingsClickListeners()
    tpi_sto_textarea_format_fix()
    tpi_sto_initTextareaStatusList()
    tpi_sto_initSearch()
    tpi_sto_initCopyButtons()
    tpi_sto_initTableActionButtons()
    tpi_sto_initSettingsMenu()
    tpi_sto_initCopyFormatOptions()
    // window.addEventListener('resize', tpi_sto_updateStickyOffset);
}

function tpi_sto_changeStatusVisibility(){
    const toggleButton = document.querySelector('.tpi-sto--odrder-status-switch-visibility')
    const stateHolder = document.querySelector('.tpi-sto--odrder-searh-data-wrapper')
    toggleButton.addEventListener('click', ()=>{
        const stateAttribute = stateHolder.getAttribute('tpi-sto-current-state')
        if(stateAttribute === 'visible'){
            stateHolder.setAttribute('tpi-sto-current-state', 'hidden')
        }else if(stateAttribute === 'hidden'){
            stateHolder.setAttribute('tpi-sto-current-state', 'visible')
        } else{
            alert('❌ wrong attribute error')
        }
    })
}

function tpi_sto_grabAndDrag_floatingWindow(){
    const floatingWrapper = document.querySelector('.tpi-sto--floating-search-wrapper');
    const container = document.querySelector('.tpi-sto--custom-fulPage');
    const sectionBlock = document.querySelector('.tpi-sto--section-block');

    if (floatingWrapper && container && sectionBlock) {
        let isDragging = false;
        let startX, startY;
        let initialLeft, initialTop;
        
        let lastScrollTop = window.pageYOffset || document.documentElement.scrollTop;
        let scrollAnimationFrame = null;
        
        function canDrag() {
            const currentState = sectionBlock.getAttribute('tpi-sto-current-state');
            return currentState === 'floating';
        }
        
        floatingWrapper.style.transition = 'none';
        
        function canStartDrag(element) {
            if (!canDrag()) return false;
            
            if (element.closest('button') || 
                element.closest('textarea') || 
                element.closest('.tpi-sto--odrder-searh-data-container')) {
                return false;
            }
            
            return element.closest('.tpi-sto--floating-search-wrapper') === floatingWrapper ||
                element.closest('.tpi-sto--section-wrapper-title.tpi-sto--floating-wrapper-title');
        }
        
        function disableSelection() {
            document.body.style.userSelect = 'none';
            document.body.style.webkitUserSelect = 'none';
            document.body.style.cursor = 'grabbing';
            
        }
        
        function enableSelection() {
            document.body.style.userSelect = '';
            document.body.style.webkitUserSelect = '';
            document.body.style.cursor = '';
        }
        
        function checkBoundaries() {
            const containerRect = container.getBoundingClientRect();
            const wrapperRect = floatingWrapper.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            let minVisibleTop = 5;
            
            const maxX = containerRect.width - wrapperRect.width - 5;
            const maxY = containerRect.height - wrapperRect.height - 5;
            
            let currentX = parseInt(floatingWrapper.style.left) || 0;
            let currentY = parseInt(floatingWrapper.style.top) || 0;
            
            currentX = Math.max(5, Math.min(currentX, maxX));
            currentY = Math.max(5, Math.min(currentY, maxY));
            
            if (containerRect.height > viewportHeight) {
                const wrapperAbsoluteTop = currentY + containerRect.top;
                const wrapperBottom = wrapperAbsoluteTop + wrapperRect.height;
                
                const maxVisibleBottom = viewportHeight - 15;
                
                if (wrapperBottom > maxVisibleBottom) {
                    const correction = wrapperBottom - maxVisibleBottom;
                    currentY = Math.max(5, currentY - correction);
                }
                
                if (wrapperAbsoluteTop < minVisibleTop) {
                    const correction = minVisibleTop - wrapperAbsoluteTop;
                    currentY = Math.min(maxY, currentY + correction);
                }
            }
            
            floatingWrapper.style.left = currentX + 'px';
            floatingWrapper.style.top = currentY + 'px';
        }
        
        window.addEventListener('scroll', (e) => {
            const currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollDiff = currentScrollTop - lastScrollTop;

            if (isDragging) {
                initialTop += scrollDiff;
                floatingWrapper.style.top = (parseInt(floatingWrapper.style.top) + scrollDiff) + 'px';
            } else {
                if (scrollAnimationFrame) cancelAnimationFrame(scrollAnimationFrame);
                scrollAnimationFrame = requestAnimationFrame(() => {
                    const currentTop = parseInt(floatingWrapper.style.top) || 0;
                    floatingWrapper.style.top = (currentTop + scrollDiff) + 'px';
                    checkBoundaries();
                });
            }

            lastScrollTop = currentScrollTop;
        }, { passive: true });
        
        document.addEventListener('mousedown', function(e) {
            if (!canStartDrag(e.target)) return;
            
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;
            
            const computedStyle = getComputedStyle(floatingWrapper);
            initialLeft = parseInt(computedStyle.left) || 0;
            initialTop = parseInt(computedStyle.top) || 0;
            
            lastScrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            floatingWrapper.classList.add('tpi-sto--floating-search-wrapper-grabbing');
            
            disableSelection();
            
            function onMouseMove(e) {
                if (!isDragging) return;
                
                if (scrollAnimationFrame) {
                    cancelAnimationFrame(scrollAnimationFrame);
                }
                
                scrollAnimationFrame = requestAnimationFrame(() => {
                    const deltaX = e.clientX - startX;
                    const deltaY = e.clientY - startY;
                    
                    let newX = initialLeft + deltaX;
                    let newY = initialTop + deltaY;
                    
                    floatingWrapper.style.left = newX + 'px';
                    floatingWrapper.style.top = newY + 'px';
                    
                    checkBoundaries();
                });
            }
            
            function onMouseUp() {
                isDragging = false;
                
                floatingWrapper.classList.remove('tpi-sto--floating-search-wrapper-grabbing');
                
                enableSelection();
                
                checkBoundaries();
                
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
            }
            
            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        });
        
        checkBoundaries();
        
        window.addEventListener('resize', checkBoundaries);
    }
}

function tpi_sto_switchFloatingTextareaPin(){
    const mainSection = document.querySelector('.tpi-sto--section-block')
    const pinSwitcher = document.querySelector('.tpi-sto--switch-pin-floating-window-switch')
    const floatingWindow = document.querySelector('.tpi-sto--floating-search-wrapper')
    const switchButton = document.querySelector('.tpi-sto--switch-size-window-switch')
    const otherSection = document.querySelector('.tpi-sto--main-section-wrapper')
    pinSwitcher.addEventListener('click', ()=>{
        const attributeData = mainSection.getAttribute('tpi-sto-current-state')
        if(attributeData === 'floating'){
            mainSection.setAttribute('tpi-sto-current-state', 'default')
            pinSwitcher.innerHTML = `${tpiIcon__unPin}`
            otherSection.classList.add('tpi-sto--floating-animatedZindex')
            switchButton.style.display = 'none'
            setTimeout(() => {
                otherSection.classList.remove('tpi-sto--floating-animatedZindex')
            }, 310);
        }else{
            mainSection.setAttribute('tpi-sto-current-state', 'floating')
            pinSwitcher.innerHTML = `${tpi_sto_icon_pin}`
            switchButton.style.display = 'flex'
            setTimeout(() => {
                switchButton.style.animation = 'tpiFloatingWindowSize-switch 300ms ease-in-out'
            }, 1);
        }
    })
}

function tpi_sto_changeFloatingWindowSize() {
    const floatingWrapper = document.querySelector('.tpi-sto--floating-search-wrapper');
    const switchButton = document.querySelector('.tpi-sto--switch-size-window-switch');
    let hoverTimeout;
    let mouseOnFloatingWindow = false;
    let isAnimating = false;
    let queuedState = null;

    switchButton.addEventListener('click', () => {
        const state = switchButton.getAttribute('tpi-sto-current-state');
        if (state === 'marked') {
            switchButton.setAttribute('tpi-sto-current-state', 'unmarked');
            switchButton.innerHTML = `${tpi_sto_icon_decrease}`;
            if (!mouseOnFloatingWindow) requestAnimation('default');
        } else {
            switchButton.setAttribute('tpi-sto-current-state', 'marked');
            switchButton.innerHTML = `${tpi_sto_icon_increase}`;
            floatingWrapper.setAttribute('tpi-sto-current-state', 'minimized');
            if (!mouseOnFloatingWindow) requestAnimation('minimized');
        }
    });

    floatingWrapper.addEventListener('mouseenter', () => {
        mouseOnFloatingWindow = true;
        clearTimeout(hoverTimeout);
        const state = switchButton.getAttribute('tpi-sto-current-state');
        if (state === 'marked') hoverTimeout = setTimeout(() => requestAnimation('default'), 100);
    });

    floatingWrapper.addEventListener('mouseleave', () => {
        mouseOnFloatingWindow = false;
        clearTimeout(hoverTimeout);
        const state = switchButton.getAttribute('tpi-sto-current-state');
        if (state === 'marked') hoverTimeout = setTimeout(() => requestAnimation('minimized'), 200);
    });

    function requestAnimation(target) {
        if (isAnimating) {
            queuedState = target;
            return;
        }
        if (target === 'minimized') animateFloatingWindow_minimized();
        if (target === 'default') animateFloatingWindow_default();
    }

    function animateFloatingWindow_minimized() {
        isAnimating = true;
        floatingWrapper.setAttribute('tpi-sto-animate-state', 'animate');
        setTimeout(() => {
            floatingWrapper.setAttribute('tpi-sto-animate-state', 'hidden');
            endAnimation();
        }, 300);
    }

    function animateFloatingWindow_default() {
        isAnimating = true;
        floatingWrapper.setAttribute('tpi-sto-animate-state', 'animate');
        setTimeout(() => {
            floatingWrapper.setAttribute('tpi-sto-animate-state', 'animate-reversed');
            setTimeout(() => {
                floatingWrapper.setAttribute('tpi-sto-animate-state', 'default');
                endAnimation();
            }, 300);
        }, 10);
    }

    function endAnimation() {
        isAnimating = false;
        if (queuedState) {
            const next = queuedState;
            queuedState = null;
        }
    }
}

function tpi_sto_settingsOverflowControl() {
    const containers = document.querySelectorAll('.tpi-sto-settings-container');
    const updaters = [];

    containers.forEach(container => {
        const arrowLeft  = container.querySelector('[tpi-sto-settings-move="left"]');
        const arrowRight = container.querySelector('[tpi-sto-settings-move="right"]');
        if (!arrowLeft || !arrowRight) return;

        const containerOverflowX = getComputedStyle(container).overflowX;
        const containerScrolls = (containerOverflowX === 'auto' || containerOverflowX === 'scroll');

        const scrollEl = containerScrolls
            ? container
            : (container.querySelector('.tpi-sto--settings-block') || container);

        const update = () => {
            const maxScroll = scrollEl.scrollWidth - scrollEl.clientWidth;
            arrowLeft.hidden  = scrollEl.scrollLeft <= 2;
            arrowRight.hidden = scrollEl.scrollLeft >= maxScroll - 2;
        };

        arrowLeft.addEventListener('click',  () => { scrollEl.scrollLeft -= 180; });
        arrowRight.addEventListener('click', () => { scrollEl.scrollLeft += 180; });

        scrollEl.addEventListener('scroll', update);
        updaters.push(update);
        update();
    });

    window.addEventListener('resize', () => updaters.forEach(fn => fn()));
}

function tpi_sto_settingsClickListeners(){
    const sto_settingsWrapper = document.querySelector('.tpi-sto--section-wrapper.tpi-sto--search-settings-wrapper')
    const sto_visibilitySwitcher = document.querySelector('.tpi-sto--settings-toggle')
    const sto_pinSwitcher = document.querySelector('.tpi-sto--settings-switch-pin-sticky')
    const tpi_settings_option_1 = document.getElementById('tpi-sto--settings-option-1')
    const tpi_settings_option_3 = document.getElementById('tpi-sto--settings-option-3')
    const tpi_settings_option_4 = document.getElementById('tpi-sto--settings-option-4')
    const tpi_settings_option_5 = document.getElementById('tpi-sto--settings-option-5')
    const tpi_settings_option_6 = document.getElementById('tpi-sto--settings-option-6')
    const tpi_settings_option_7 = document.getElementById('tpi-sto--settings-option-7')
    const tpi_settings_option_8 = document.getElementById('tpi-sto--settings-option-8');
    const tpi_settings_option_9 = document.getElementById('tpi-sto--settings-option-9');
    const tpi_settings_option_10 = document.getElementById('tpi-sto--settings-option-10');

    sto_settingsWrapper.addEventListener('click', (event) => {
        if (sto_visibilitySwitcher.contains(event.target)) {
            const sto_settings_rawAttribute = sto_visibilitySwitcher.getAttribute('tpi-sto-current-state')
            if(sto_settings_rawAttribute == 'visible'){
                sto_visibilitySwitcher.setAttribute('tpi-sto-current-state', 'hidden')
            }else{
                sto_visibilitySwitcher.setAttribute('tpi-sto-current-state', 'visible')
            }
        }else if(sto_pinSwitcher.contains(event.target)) {
            const sto_settings_rawAttribute = sto_pinSwitcher.getAttribute('tpi-sto-current-state')
            if(sto_settings_rawAttribute == 'marked'){
                sto_pinSwitcher.setAttribute('tpi-sto-current-state', 'unmarked')
                sto_pinSwitcher.innerHTML = tpiIcon__unPin
            }else{
                sto_pinSwitcher.setAttribute('tpi-sto-current-state', 'marked')
                sto_pinSwitcher.innerHTML = tpi_sto_icon_pin
            }
        }else if(tpi_settings_option_1.contains(event.target)) {
            const tpi_sto__tbody = document.querySelector('.tpi-sto--table-tbody-wrapper')
            const sto_option_rawAttribute = tpi_sto__tbody.hasAttribute('tpi-stop-extended-status-animation')
            
            if(tpi_settings_option_1.checked && sto_option_rawAttribute){
                tpi_sto__tbody.removeAttribute('tpi-stop-extended-status-animation')
            }else if(!tpi_settings_option_1.checked && sto_option_rawAttribute){
                tpi_sto__tbody.setAttribute('tpi-stop-extended-status-animation', '')
            }else if(!sto_option_rawAttribute){
                if(tpi_settings_option_1.checked){
                    tpi_sto__tbody.removeAttribute('tpi-stop-extended-status-animation')
                }else{
                    tpi_sto__tbody.setAttribute('tpi-stop-extended-status-animation', '')
                }
            }
        }
        // else if(tpi_settings_option_2.contains(event.target)) {
        //     const tpi_sto__tbody = document.querySelector('.tpi-sto--table-tbody-wrapper');
        //     const tpi_sto__thead = document.querySelector('.tpi-sto--table-thead-wrapper');
        //     const isCurrentlyHidden = tpi_sto__tbody.hasAttribute('tpi-hidden-return-barcode');
            
            // if(tpi_settings_option_2.checked){
            //     // Показать колонку
            //     tpi_sto__tbody.removeAttribute('tpi-hidden-return-barcode');
            //     tpi_sto__thead.removeAttribute('tpi-hidden-return-barcode');
                
            //     // Показать все ячейки
            //     document.querySelectorAll('[tpi-sto-tbody-return-sortable]').forEach(cell => {
            //         cell.style.display = '';
            //     });
            // } else {
            //     // Скрыть колонку
            //     tpi_sto__tbody.setAttribute('tpi-hidden-return-barcode', '');
            //     tpi_sto__thead.setAttribute('tpi-hidden-return-barcode', '');
                
            //     setTimeout(() => {
            //         if(!tpi_settings_option_2.checked){
            //             document.querySelectorAll('[tpi-sto-tbody-return-sortable]').forEach(cell => {
            //                 cell.style.display = 'none';
            //             });
            //         }
            //     }, 750);
            // }
        // }
        else if(tpi_settings_option_3.contains(event.target)) {
            const tpi_sto__contentSection = document.querySelector('.tpi-sto--content-section')
            const sto_option_rawAttribute = tpi_sto__contentSection.hasAttribute('tpi-hide-liquid-glass-effect')
            
            if(tpi_settings_option_3.checked && sto_option_rawAttribute){
                tpi_sto__contentSection.removeAttribute('tpi-hide-liquid-glass-effect')
            }else if(!tpi_settings_option_3.checked && sto_option_rawAttribute){
                tpi_sto__contentSection.setAttribute('tpi-hide-liquid-glass-effect', '')
            }else if(!sto_option_rawAttribute){
                if(tpi_settings_option_3.checked){
                    tpi_sto__contentSection.removeAttribute('tpi-hide-liquid-glass-effect')
                }else{
                    tpi_sto__contentSection.setAttribute('tpi-hide-liquid-glass-effect', '')
                }
            }
        }else if(tpi_settings_option_4.contains(event.target)) {
            const tpi_sto__tbody = document.querySelector('.tpi-sto--table-tbody-wrapper')
            const sto_option_rawAttribute = tpi_sto__tbody.hasAttribute('tpi-hide-extra-icons')
            
            if(tpi_settings_option_4.checked && sto_option_rawAttribute){
                tpi_sto__tbody.removeAttribute('tpi-hide-extra-icons')
            }else if(!tpi_settings_option_4.checked && sto_option_rawAttribute){
                tpi_sto__tbody.setAttribute('tpi-hide-extra-icons', '')
            }else if(!sto_option_rawAttribute){
                if(tpi_settings_option_4.checked){
                    tpi_sto__tbody.removeAttribute('tpi-hide-extra-icons')
                }else{
                    tpi_sto__tbody.setAttribute('tpi-hide-extra-icons', '')
                }
            }
        }else if(tpi_settings_option_5.contains(event.target)) {
            const tpi_sto__tbody = document.querySelector('.tpi-sto--table-tbody-wrapper')
            const sto_option_rawAttribute = tpi_sto__tbody.hasAttribute('tpi-extra-grid')
            
            if(tpi_settings_option_5.checked && sto_option_rawAttribute){
                tpi_sto__tbody.setAttribute('tpi-extra-grid', '')
            }else if(!tpi_settings_option_5.checked && sto_option_rawAttribute){
                tpi_sto__tbody.removeAttribute('tpi-extra-grid')
            }else if(!sto_option_rawAttribute){
                if(tpi_settings_option_5.checked){
                    tpi_sto__tbody.setAttribute('tpi-extra-grid', '')
                }else{
                    tpi_sto__tbody.removeAttribute('tpi-extra-grid')
                }
            }
        }else if(tpi_settings_option_6.contains(event.target)) {
            const tpi_sto__tbody = document.querySelector('.tpi-sto--table-tbody-wrapper')
            const sto_option_rawAttribute = tpi_sto__tbody.hasAttribute('tpi-hide-extra-option-buttons')
            
            if(tpi_settings_option_6.checked && sto_option_rawAttribute){
                tpi_sto__tbody.setAttribute('tpi-hide-extra-option-buttons', '')
            }else if(!tpi_settings_option_6.checked && sto_option_rawAttribute){
                tpi_sto__tbody.removeAttribute('tpi-hide-extra-option-buttons')
            }else if(!sto_option_rawAttribute){
                if(tpi_settings_option_6.checked){
                    tpi_sto__tbody.setAttribute('tpi-hide-extra-option-buttons', '')
                }else{
                    tpi_sto__tbody.removeAttribute('tpi-hide-extra-option-buttons')
                }
            }
        }else if(tpi_settings_option_7.contains(event.target)) {
            const tpi_sto__tbody = document.querySelector('.tpi-sto--table-tbody-wrapper')
            const sto_option_rawAttribute = tpi_sto__tbody.hasAttribute('tpi-hide-null-cells')
            
            if(tpi_settings_option_7.checked && sto_option_rawAttribute){
                tpi_sto__tbody.removeAttribute('tpi-hide-null-cells')
            }else if(!tpi_settings_option_7.checked && sto_option_rawAttribute){
                tpi_sto__tbody.setAttribute('tpi-hide-null-cells', '')
            }else if(!sto_option_rawAttribute){
                if(tpi_settings_option_7.checked){
                    tpi_sto__tbody.removeAttribute('tpi-hide-null-cells')
                }else{
                    tpi_sto__tbody.setAttribute('tpi-hide-null-cells', '')
                }
            }
        } else if (tpi_settings_option_8.contains(event.target)) {
            const tbody = document.querySelector('.tpi-sto--table-tbody-wrapper');
            if (!tbody) return;

            if (tpi_settings_option_8.checked) {
                tbody.setAttribute('tpi-hide-empty-columns', '');
            } else {
                tbody.removeAttribute('tpi-hide-empty-columns');
            }
        }else if(tpi_settings_option_9.contains(event.target)) {
            tpi_sto_applyRowIndexVisibility(tpi_settings_option_9.checked);
        } else if (tpi_settings_option_10.contains(event.target)) {
            const tbody = document.querySelector('.tpi-sto--table-tbody-wrapper');
            if (!tbody) return;

            if (tpi_settings_option_10.checked) {
                tbody.removeAttribute('tpi-hide-extra-search');
                // tpi_sto_handleExtraSearchToggle(true);
            } else {
                tbody.setAttribute('tpi-hide-extra-search', '');
                // tpi_sto_handleExtraSearchToggle(false);
            }
        }
    });
}

//! Открывает выпадающее меню разделов настроек и переключает панели
function tpi_sto_initSettingsMenu() {
    const title = document.querySelector('.tpi-sto--setings-title');
    const dropdown = document.querySelector('.tpi-sto--settings-menu-dropdown');
    const items = document.querySelectorAll('.tpi-sto--settings-menu-item');
    const panels = document.querySelectorAll('[tpi-sto-panel]');

    if (!title || !dropdown || !items.length) return;

    function closeMenu() {
        dropdown.setAttribute('tpi-sto-current-state', 'hidden');
        title.setAttribute('tpi-sto-current-state', 'closed');
    }

    function openMenu() {
        dropdown.setAttribute('tpi-sto-current-state', 'visible');
        title.setAttribute('tpi-sto-current-state', 'open');
    }

    //! Синхронизирует иконку, текст и tpi-sto-current-style заголовка с выбранным пунктом
    function syncTitleWithItem(item) {
        const itemIcon = item.querySelector('.tpi-sto--settings-menu-item-icon');
        const itemText = item.querySelector('p');
        const itemName = item.getAttribute('tpi-sto-menu-item');

        const titleMainIcon = title.querySelector('icon');
        const titleText = title.querySelector('p');

        if (itemIcon && titleMainIcon) {
            titleMainIcon.innerHTML = itemIcon.innerHTML;
        }
        if (itemText && titleText) {
            titleText.textContent = itemText.textContent;
        }
        if (itemName !== null) {
            title.setAttribute('tpi-sto-current-style', itemName);
        }
    }

    title.addEventListener('click', (e) => {
        e.stopPropagation();
        const state = dropdown.getAttribute('tpi-sto-current-state');
        if (state === 'hidden') openMenu();
        else closeMenu();
    });

    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target) && !title.contains(e.target)) {
            closeMenu();
        }
    });

    items.forEach((item) => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();

            const panelName = item.getAttribute('tpi-sto-menu-item');

            items.forEach(i => i.setAttribute('tpi-sto-menu-item-state', ''));
            item.setAttribute('tpi-sto-menu-item-state', 'active');

            syncTitleWithItem(item);

            panels.forEach(panel => {
                const isMatch = panel.getAttribute('tpi-sto-panel') === panelName;
                panel.setAttribute('tpi-sto-panel-state', isMatch ? 'visible' : 'hidden');
            });

            closeMenu();
        });
    });

    let initiallyActive = document.querySelector(
        '.tpi-sto--settings-menu-item[tpi-sto-menu-item-state="active"]'
    );
    if (!initiallyActive) {
        const currentStyle = title.getAttribute('tpi-sto-current-style');
        if (currentStyle) {
            initiallyActive = document.querySelector(
                `.tpi-sto--settings-menu-item[tpi-sto-menu-item="${currentStyle}"]`
            );
        }
    }
    if (initiallyActive) syncTitleWithItem(initiallyActive);
}

//! Переключает активный формат копирования
function tpi_sto_initCopyFormatOptions() {
    const options = document.querySelectorAll('.tpi-sto--copy-format-option');
    if (!options.length) return;

    options.forEach(option => {
        option.addEventListener('click', () => {
            options.forEach(o => o.removeAttribute('tpi-sto-copy-format-state'));
            option.setAttribute('tpi-sto-copy-format-state', 'active');
        });
    });
}

function tpi_sto_isExtraSearchEnabled() {
    const tbody = document.querySelector('.tpi-sto--table-tbody-wrapper');
    if (!tbody) return true;
    return !tbody.hasAttribute('tpi-hide-extra-search');
}

//! Форматирование текстового поля: удаление лишних символов, разбивка по пробелам, вставка с новой строки
function tpi_sto_textarea_format_fix() {
    const textarea = document.querySelector('.tpi--sto-textarea-data-container');
    if (!textarea) return;

    //! --- Вспомогательные функции для работы со строками ---
    function getLines() { return textarea.value.split('\n'); }
    function setLines(lines, cursorPos) {
        textarea.value = lines.join('\n');
        if (cursorPos !== undefined) textarea.setSelectionRange(cursorPos, cursorPos);
        tpi_sto_rebuildStatusList();
    }
    function getLineIndex(pos) {
        const lines = getLines();
        let count = 0;
        for (let i = 0; i < lines.length; i++) {
            const len = lines[i].length;
            if (pos <= count + len) return i;
            count += len + 1;
        }
        return lines.length - 1;
    }
    function getLineStart(idx) {
        const lines = getLines();
        let pos = 0;
        for (let i = 0; i < idx; i++) pos += lines[i].length + 1;
        return pos;
    }
    function getLineEnd(idx) {
        const lines = getLines();
        let pos = 0;
        for (let i = 0; i <= idx; i++) pos += lines[i].length + 1;
        return pos - 1;
    }

    //! --- Стек undo/redo ---
    const MAX_HISTORY = 50;
    let history = [];
    let historyIndex = -1;
    let isUndoRedo = false;

    function pushState() {
        if (isUndoRedo) return;
        const current = textarea.value;
        if (historyIndex < history.length - 1) {
            history = history.slice(0, historyIndex + 1);
        }
        history.push(current);
        if (history.length > MAX_HISTORY) history.shift();
        historyIndex = history.length - 1;
    }

    function undo() {
        if (historyIndex <= 0) return;
        isUndoRedo = true;
        historyIndex--;
        textarea.value = history[historyIndex];
        textarea.setSelectionRange(textarea.value.length, textarea.value.length);
        tpi_sto_rebuildStatusList();
        isUndoRedo = false;
    }

    function redo() {
        if (historyIndex >= history.length - 1) return;
        isUndoRedo = true;
        historyIndex++;
        textarea.value = history[historyIndex];
        textarea.setSelectionRange(textarea.value.length, textarea.value.length);
        tpi_sto_rebuildStatusList();
        isUndoRedo = false;
    }

    pushState();

    //! Обработчик клавиатуры
    textarea.addEventListener('keydown', function(e) {
        const key = e.key, shift = e.shiftKey, alt = e.altKey, ctrl = e.ctrlKey || e.metaKey;
        const pos = textarea.selectionStart;

        if (key === 'z' && ctrl && !shift && !alt) { e.preventDefault(); undo(); return; }
        if (key === 'y' && ctrl && !shift && !alt) { e.preventDefault(); redo(); return; }

        //! Удаление строки
        if (key === 'Delete' && shift && !alt && !ctrl) {
            e.preventDefault();
            const lines = getLines();
            const idx = getLineIndex(pos);
            if (lines.length === 1) return;
            lines.splice(idx, 1);
            const newPos = (idx < lines.length)
                ? getLineStart(idx)
                : getLineStart(lines.length - 1) + lines[lines.length - 1].length;
            setLines(lines, newPos);
            pushState();
            return;
        }

        //! Перемещение строки вверх
        if (key === 'ArrowUp' && alt && !shift && !ctrl) {
            e.preventDefault();
            const lines = getLines();
            const idx = getLineIndex(pos);
            if (idx === 0) return;
            [lines[idx - 1], lines[idx]] = [lines[idx], lines[idx - 1]];
            setLines(lines, getLineStart(idx - 1) + lines[idx - 1].length);
            pushState();
            return;
        }

        //! Перемещение строки вниз
        if (key === 'ArrowDown' && alt && !shift && !ctrl) {
            e.preventDefault();
            const lines = getLines();
            const idx = getLineIndex(pos);
            if (idx === lines.length - 1) return;
            [lines[idx], lines[idx + 1]] = [lines[idx + 1], lines[idx]];
            setLines(lines, getLineStart(idx + 1) + lines[idx + 1].length);
            pushState();
            return;
        }

        //! Пробел в конце строки → перенос
        if (key === ' ' && !shift && !alt && !ctrl) {
            const idx = getLineIndex(pos);
            const lineEnd = getLineEnd(idx);
            if (pos === lineEnd + 1) {
                e.preventDefault();
                const before = textarea.value.substring(0, pos);
                const after = textarea.value.substring(pos);
                textarea.value = before + '\n' + after;
                textarea.setSelectionRange(pos + 1, pos + 1);
                tpi_sto_rebuildStatusList();
                pushState();
            }
        }
    });

    //! Вставка из буфера
    textarea.addEventListener('paste', function(e) {
        const clipboard = (e.clipboardData || window.clipboardData).getData('text');
        if (!clipboard) return;
        e.preventDefault();

        const preprocessed = clipboard.split('\n').map(line => {
            const open = line.indexOf('(');
            const close = line.indexOf(')', open + 1);
            if (open !== -1 && close !== -1 && close > open) {
                return line.slice(open + 1, close);
            }
            return line;
        }).join('\n');

        let cleaned = preprocessed.replace(/\t/g, ' ');
        cleaned = cleaned.replace(/[^a-zA-Z0-9\-_./\s]/g, ' ');
        const parts = cleaned.split(/\s+/).filter(p => p.length > 0);
        if (parts.length === 0) return;
        const result = parts.join('\n');

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const hasSelection = start !== end;

        if (hasSelection) {
            const before = textarea.value.substring(0, start);
            const after = textarea.value.substring(end);
            textarea.value = before + result + after;
            const cursorPos = before.length + result.length;
            textarea.setSelectionRange(cursorPos, cursorPos);
        } else {
            const lines = getLines();
            const pos = start;
            const idx = getLineIndex(pos);
            const lineEnd = getLineEnd(idx);
            const currentLine = lines[idx];

            const before = textarea.value.substring(0, lineEnd + 1);
            const after = textarea.value.substring(lineEnd + 1);
            const separator = (currentLine.trim().length > 0) ? '\n' : '';
            const newText = before + separator + result + (after ? '\n' + after : '');
            const cursorPos = before.length + separator.length + result.length;
            textarea.value = newText;
            textarea.setSelectionRange(cursorPos, cursorPos);
        }

        tpi_sto_rebuildStatusList();
        pushState();
    });

    //! Сохранение состояния при нативном вводе
    textarea.addEventListener('input', function(e) {
        if (isUndoRedo) return;
        pushState();
    });
}

async function tpi_sto_resolvePersonalIds(ids, token) {
    if (!ids || ids.length === 0) return {};
    const sortingCenterId = tpi_sto_getSortingCenterId();
    if (!sortingCenterId) return {};
    const baseUrl = 'https://logistics.market.yandex.ru/api/resolve/?r=logPoint/getLogpointPersonalIdBulk:getLogpointPersonalIdBulk';
    
    const chunkSize = 5; //! Кол-вл ids за 1 запрос
    const chunks = [];
    for (let i = 0; i < ids.length; i += chunkSize) {
        chunks.push(ids.slice(i, i + chunkSize));
    }
    
    const fetchChunk = async (chunk) => {
        const body = {
            params: [{
                campaignId: parseInt(sortingCenterId, 10),
                ids: chunk
            }],
            path: `/sorting-center/${sortingCenterId}/sortables?`
        };
        try {
            const response = await fetch(baseUrl, {
                method: 'POST',
                headers: {
                    'accept': '*/*',
                    'content-type': 'application/json',
                    'sk': token,
                    'x-market-core-service': '<UNKNOWN>'
                },
                body: JSON.stringify(body),
                credentials: 'include'
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const json = await response.json();
            return json.results?.[0]?.data || {};
        } catch (e) {
            console.warn('Ошибка разрешения personalId для чанка:', e);
            return {};
        }
    };
    
    const chunkResults = await Promise.all(chunks.map(chunk => fetchChunk(chunk)));
    
    const combined = {};
    for (const result of chunkResults) {
        Object.assign(combined, result);
    }
    return combined;
}

// A- Основаня логика поиска
// A- Основаня логика поиска
// A- Основаня логика поиска

//! Маппинг статусов (читаемые названия)
const statusMap = {
    'AWAITING_DIRECT': 'Ожидает приемки',
    'ARRIVED_DIRECT': 'Принят',
    'SORTED_DIRECT': 'Отсортирован',
    'KEEPED_DIRECT': 'На хранении',
    'PREPARED_DIRECT': 'Подготовлен',
    'SHIPPED_DIRECT': 'Отгружен',
    'CONSOLIDATED': 'Консолидирован в лоте',
    'AWAITING_RETURN': 'Ожидает приемки (ВП)',
    'ACCEPTED_RETURN': 'Принят (ВП)',
    'SORTED_RETURN': 'Отсортирован (ВП)',
    'KEEPED_RETURN': 'На хранении (ВП)',
    'PREPARED_RETURN': 'Подготовлен (ВП)',
    'SHIPPED_RETURN': 'Отгружен (ВП)',
    'CANCELLED': 'Отменен',
    'DELETED': 'Удален'
};

//! Маппинг типов (читаемые названия)
const typeMap = {
    'PLACE': 'Посылка',
    'PALLET': 'Палета',
    'ORPHAN_PALLET': 'Обезличенная палета',
    'DROP_PALLET': 'Палета ФФЦ (дропка)',
    'TOT': 'TOT',
    'BATCH': 'Батч',
    'POLYBOX': 'Короб полибокса',
    'POLYBOX_CAP': 'Крышка полибокса',
    'POLYBOX_TRAY': 'Поддон полибокса',
    'XDOC_PALLET': 'XDOC палета',
    'XDOC_BOX': 'XDOC короб',
    'ANOMALY': 'Аномалия',
    'CART': 'Тележка',
    'COURIER_PALLET': 'Палета МК',
    'CLIENT_RETURN': 'Клиентский возврат',
    'ZASYL': 'Засыл'
};

//! Маппинг иконок статусов
const statusIconMap = {
    'AWAITING_DIRECT': tpi_sto_icon_STATUS_waiting_accept,
    'ARRIVED_DIRECT': tpi_sto_icon_STATUS_accepte,
    'SORTED_DIRECT': tpi_sto_icon_STATUS_sorted,
    'KEEPED_DIRECT': tpi_sto_icon_STATUS_hran,
    'PREPARED_DIRECT': tpi_sto_icon_STATUS_ready,
    'SHIPPED_DIRECT': tpi_sto_icon_STATUS_shipped,
    'CONSOLIDATED': tpi_sto_icon_STATUS_consolidated,
    'AWAITING_RETURN': tpi_sto_icon_STATUS_waiting_accept,
    'ACCEPTED_RETURN': tpi_sto_icon_STATUS_accepte,
    'SORTED_RETURN': tpi_sto_icon_STATUS_sorted,
    'KEEPED_RETURN': tpi_sto_icon_STATUS_hran,
    'PREPARED_RETURN': tpi_sto_icon_STATUS_ready,
    'SHIPPED_RETURN': tpi_sto_icon_STATUS_shipped,
    'CANCELLED': tpi_sto_icon_STATUS_canceled,
    'DELETED': tpi_sto_icon_STATUS_deleted
};

//! Маппинг иконок типов
const typeIconMap = {
    'PLACE': tpi_sto_icon_TYPE_place,
    'PALLET': tpi_sto_icon_TYPE_pallet,
    'ORPHAN_PALLET': tpi_sto_icon_TYPE_emptyLot,
    'DROP_PALLET': tpi_sto_icon_TYPE_UNKNOWN,
    'TOT': tpi_sto_icon_TYPE_tot,
    'BATCH': tpi_sto_icon_TYPE_batch,
    'POLYBOX': tpi_sto_icon_TYPE_polybox,
    'POLYBOX_CAP': tpi_sto_icon_TYPE_polybox,
    'POLYBOX_TRAY': tpi_sto_icon_TYPE_polybox,
    'XDOC_PALLET': tpi_sto_icon_TYPE_pallet,
    'XDOC_BOX': tpi_sto_icon_TYPE_place,
    'ANOMALY': tpi_sto_icon_TYPE_anomaly,
    'CART': tpi_sto_icon_TYPE_cart,
    'COURIER_PALLET': tpi_sto_icon_TYPE_pallet,
    'CLIENT_RETURN': tpi_sto_icon_TYPE_clientReturn,
    'ZASYL': tpi_sto_icon_TYPE_zasyl
};

//! Получение атрибутов иконки расширенного статуса
function tpi_sto_getStatusIconAttrs(stageSystemName) {
    const map = {
        'FIRST_ACCEPT_DIRECT': { extendedStatus: 'first-accept-complete', direction: 'forward' },
        'FIRST_ACCEPT_RETURN': { extendedStatus: 'first-accept-complete', direction: 'return' },
        'FINAL_ACCEPT_DIRECT': { extendedStatus: 'second-accept-complete', direction: 'forward' },
        'FINAL_ACCEPT_RETURN': { extendedStatus: 'second-accept-complete', direction: 'return' },
        'PRE_SORTED_DIRECT': { extendedStatus: 'predsort-complete', direction: 'forward' },
        'PRE_SORTED_RETURN': { extendedStatus: 'predsort-complete', direction: 'return' },
        'AWAITING_DIRECT': { extendedStatus: 'waiting-accept', direction: 'forward' },
        'AWAITING_RETURN': { extendedStatus: 'waiting-accept', direction: 'return' },
        'KEEPED_DIRECT': { extendedStatus: 'on-hran', direction: 'forward' },
        'KEEPED_RETURN': { extendedStatus: 'on-hran', direction: 'return' },
        'AWAITING_ACCEPTANCE_BY_COURIER_DIRECT': { extendedStatus: 'awaiting-courier-accept', direction: 'any' },
        'CONSOLIDATED': { extendedStatus: 'consolidated', direction: 'any' },
        'DELETED': { extendedStatus: 'deleted', direction: 'any' },
        'CANCELLED': { extendedStatus: 'canceled', direction: 'any' },
        'LABEL_CREATED_DIRECT': { extendedStatus: 'lot-created', direction: 'any' },
        'LABEL_CREATED_KEEPED_WITH_GROUP_DIRECT': { extendedStatus: 'lot-created', direction: 'any' },
        'SORTING_IN_LOT_DIRECT': { extendedStatus: 'lot-filling', direction: 'forward' },
        'SORTING_IN_LOT_RETURN': { extendedStatus: 'lot-filling', direction: 'return' },
        'PACKED_KEEPED_DIRECT': { extendedStatus: 'lot-packed-for-hran', direction: 'any' },
        'NOT_ACCEPTED_BY_COURIER_DIRECT': { extendedStatus: 'not-accept-by-courier', direction: 'any' },
        'PREPARED_DIRECT': { extendedStatus: 'loaded-in-vehicle', direction: 'any' },
        'SHIPPED_DIRECT': { extendedStatus: 'shipped', direction: 'forward' },
        'SHIPPED_RETURN': { extendedStatus: 'shipped', direction: 'return' },
        'SHIPPED_DIRECT_REPLACED': { extendedStatus: 'shipped-and-replaced', direction: 'forward' },
        'SHIPPED_RETURN_REPLACED': { extendedStatus: 'shipped-and-replaced', direction: 'return' },
        'SORTED_DIRECT': { extendedStatus: 'ready-to-shipment', direction: 'forward' },
        'SORTED_RETURN': { extendedStatus: 'ready-to-shipment', direction: 'return' },
        'PREPARED_RETURN': { extendedStatus: 'loaded-in-vehicle', direction: 'any' },
        'ARRIVED_DIRECT': { extendedStatus: 'second-accept-complete', direction: 'forward' },
        'ARRIVED_RETURN': { extendedStatus: 'second-accept-complete', direction: 'return' },
        'ORPHAN_LOT_CREATED': { extendedStatus: 'orphan-lot-created', direction: 'any' },
        'LOT_CREATED_DIRECT': { extendedStatus: 'lot-created', direction: 'any' },
        'LOT_CREATED_RETURN': { extendedStatus: 'lot-created', direction: 'any' }
    };
    return map[stageSystemName] || { extendedStatus: 'unknown', direction: 'unknown' };
}

//! Функция ожидания токена
async function tpi_sto_waitForToken(timeout = 5000) {
    return new Promise((resolve) => {
        if (typeof tpiUserTOKEN !== 'undefined' && tpiUserTOKEN) {
            resolve(tpiUserTOKEN);
            return;
        }
        const start = Date.now();
        const interval = setInterval(() => {
            if (typeof tpiUserTOKEN !== 'undefined' && tpiUserTOKEN) {
                clearInterval(interval);
                resolve(tpiUserTOKEN);
            } else if (Date.now() - start > timeout) {
                clearInterval(interval);
                resolve(null);
            }
        }, 100);
    });
}

//! ───────── Синхронизация списка статусов с textarea ─────────

//! Иконка по статусу списка
function tpi_sto_getStatusListIconHtml(status) {
    switch (status) {
        case 'searching': return tpi_sto_icon_status_SEARCHING;
        case 'searching second': return tpi_sto_icon_status_SEARCHING_SECOND;
        case 'found':     return tpi_sto_icon_status_FOUND;
        case 'no data':   return tpi_sto_icon_status_NO_DATA;
        case 'multiple':  return tpi_sto_icon_status_MULTIPLE;
        case 'empty':
        case 'new data':
        default:          return tpi_sto_icon_status_NEW_DATA;
    }
}

//! Применить статус к одному li
function tpi_sto_setLineStatus(li, status) {
    if (!li) return;
    const prevStatus = li.getAttribute('tpi-status-list-id');
    li.setAttribute('tpi-status-list-id', status);
    const icon = li.querySelector('.tpi-sto--textarea-status-icon');
    if (!icon) return;

    const isResultStatus = status === 'found' || status === 'no data' || status === 'multiple';
    if (isResultStatus && prevStatus !== status) {
        icon.setAttribute('tpi-sto-animation-popup', '');
        setTimeout(() => {
            if (icon.isConnected) icon.removeAttribute('tpi-sto-animation-popup');
        }, 310);
    }

    icon.innerHTML = tpi_sto_getStatusListIconHtml(status);
}

//! Установить статус всем НЕ пустым строкам (например, 'searching')
function tpi_sto_setAllStatuses(status) {
    const list = document.querySelector('.tpi-sto--textarea-status-ul');
    if (!list) return;
    list.querySelectorAll('.tpi-sto--textarea-status-list').forEach(li => {
        const val = li.getAttribute('tpi-status-line-value');
        if (val) tpi_sto_setLineStatus(li, status);
    });
}

//! Обновить статус всех li с конкретным значением
function tpi_sto_setStatusForValue(value, status) {
    const list = document.querySelector('.tpi-sto--textarea-status-ul');
    if (!list) return;
    list.querySelectorAll('.tpi-sto--textarea-status-list').forEach(li => {
        if (li.getAttribute('tpi-status-line-value') === value) {
            tpi_sto_setLineStatus(li, status);
        }
    });
}

//! Пересборка списка: один li = одна строка textarea
function tpi_sto_rebuildStatusList() {
    const textarea = document.querySelector('.tpi--sto-textarea-data-container');
    const list = document.querySelector('.tpi-sto--textarea-status-ul');
    if (!textarea || !list) return;

    const lines = textarea.value.split('\n');
    const existingItems = Array.from(list.querySelectorAll('.tpi-sto--textarea-status-list'));

    const valueStatus = new Map();
    existingItems.forEach((li, idx) => {
        const prevVal = tpi_sto_prevLines[idx];
        const status = li.getAttribute('tpi-status-list-id');
        if (prevVal && prevVal.trim() && status && status !== 'empty') {
            valueStatus.set(prevVal.trim(), status);
        }
    });

    list.innerHTML = '';
    let visibleIndex = 0;

    lines.forEach((line, idx) => {
        const trimmed = line.trim();
        const li = document.createElement('li');
        li.className = 'tpi-sto--textarea-status-list';
        li.setAttribute('tpi-status-line-index', String(idx));

        if (!trimmed) {
            li.setAttribute('tpi-status-list-id', 'empty');
            li.setAttribute('tpi-status-line-value', '');
            li.innerHTML = `<span class="tpi-sto--textarea-status-empty-index"></span>`;
        } else {
            visibleIndex++;
            const status = valueStatus.get(trimmed) || 'new data';
            li.setAttribute('tpi-status-list-id', status);
            li.setAttribute('tpi-status-line-value', trimmed);
            li.innerHTML = `
                <p class="tpi-sto--textarea-status-index">${visibleIndex}</p>
                <icon class="tpi-sto--textarea-status-icon">${tpi_sto_getStatusListIconHtml(status)}</icon>
            `;
        }

        list.appendChild(li);
    });

    tpi_sto_prevLines = lines.slice();
}

//! Инициализация: подписки на ввод/скролл/ресайз
function tpi_sto_initTextareaStatusList() {
    const textarea = document.querySelector('.tpi--sto-textarea-data-container');
    const list = document.querySelector('.tpi-sto--textarea-status-ul');
    const statusCol = document.querySelector('.tpi-sto--textarea-status');
    if (!textarea || !list) return;
    if (list.hasAttribute('tpi-status-list-init')) return;
    list.setAttribute('tpi-status-list-init', 'true');

    tpi_sto_rebuildStatusList();

    let rafSync = null;
    let lastApplied = null;

    const applySync = () => {
        rafSync = null;
        const top = textarea.scrollTop;
        if (top !== lastApplied) {
            list.style.transform = `translate3d(0, ${-top}px, 0)`;
            lastApplied = top;
        }
    };

    const scheduleSync = () => {
        if (rafSync) return;
        rafSync = requestAnimationFrame(applySync);
    };

    textarea.addEventListener('scroll', scheduleSync, { passive: true });
    applySync();

    const handleInput = () => {
        tpi_sto_rebuildStatusList();
        lastApplied = null;
        requestAnimationFrame(() => {
            applySync();
            scheduleSync();
        });
    };
    textarea.addEventListener('input', handleInput);

    if (statusCol) {
        let wheelRaf = null;

        statusCol.addEventListener('wheel', (e) => {
            e.preventDefault();

            const startTop = textarea.scrollTop;
            const delta    = e.deltaY;
            const duration = 160;
            const startTime = performance.now();

            if (wheelRaf) cancelAnimationFrame(wheelRaf);

            const step = (now) => {
                const t = Math.min(1, (now - startTime) / duration);
                const ease = 1 - Math.pow(1 - t, 3);
                textarea.scrollTop = startTop + delta * ease;
                if (t < 1) wheelRaf = requestAnimationFrame(step);
                else       wheelRaf = null;
            };
            wheelRaf = requestAnimationFrame(step);
        }, { passive: false });
    }
}

//B- ───────── END Синхронизация списка статусов с textarea END ─────────

//! Инициализация поиска
function tpi_sto_initSearch() {
    const searchButton = document.querySelector('.tpi-sto--start-searching');
    if (searchButton) {
        searchButton.addEventListener('click', tpi_sto_handleSearch);
    }
}

//! Получение sortingCenterId из URL
function tpi_sto_getSortingCenterId() {
    const match = location.pathname.match(/\/sorting-center\/(\d+)/);
    return match ? match[1] : null;
}

//! Определение типа строки (1 – ШК, 2 – ГМ)
function tpi_sto_detectQueryType(text) {
    const trimmed = text.trim();
    const startsWithGroup = /^(LO-|FF-|AE-|0000)/.test(trimmed);
    const isOnlyDigits11 = /^\d{11}$/.test(trimmed);
    const isGroupType = startsWithGroup || isOnlyDigits11;

    const startsWithBarcode = /^(YP|0|MFYP|F0254|F1254|F2254|F3000|F4000|F5000|F6254|BP|SP|VOZ|PVZ|P0|YMCN)/.test(trimmed);
    const hasDashAndMinLen = trimmed.length >= 13 && trimmed.includes('-') || trimmed.length >= 18;
    const isBarcodeType = startsWithBarcode || hasDashAndMinLen;

    if (isGroupType) return 1;
    if (isBarcodeType) return 2;
    return 2;
}
//! Функция для выполнения массива задач с ограничением одновременных
async function asyncPool(limit, items, iteratorFn) {
    const results = [];
    const executing = [];
    for (const item of items) {
        const p = Promise.resolve().then(() => iteratorFn(item));
        results.push(p);
        if (limit <= items.length) {
            const e = p.then(() => executing.splice(executing.indexOf(e), 1));
            executing.push(e);
            if (executing.length >= limit) {
                await Promise.race(executing);
            }
        }
    }
    return Promise.all(results);
}

//! Выполнение запроса к API с токеном
async function tpi_sto_fetchData(type, value, sortingCenterId, token) {
    const baseUrl = 'https://logistics.market.yandex.ru/api/resolve/?r=sortingCenter/sortables/resolveSortableReport:resolveSortableReport';
    let body, path;
    if (type === 1) {
        body = {
            params: [{
                sortableStatuses: [],
                stages: [],
                sortableBarcode: '',
                outboundIdTitle: '',
                groupingDirectionId: '',
                groupingDirectionName: '',
                groupCode: value,
                sortingCenterId: parseInt(sortingCenterId, 10),
                page: 0,
                size: 200,
                sortableTypes: [],
                crossDockOnly: false
            }],
            path: `/sorting-center/${sortingCenterId}/sortables?sortableTypes=&sortableStatusesLeafs=&sortableStatuses=&sortableBarcode=&outboundIdTitle=&groupingDirectionId=&groupingDirectionName=&groupCode=${encodeURIComponent(value)}`
        };
    } else {
        body = {
            params: [{
                sortableStatuses: [],
                stages: [],
                sortableBarcode: value,
                outboundIdTitle: '',
                groupingDirectionId: '',
                groupingDirectionName: '',
                sortingCenterId: parseInt(sortingCenterId, 10),
                page: 0,
                size: 200,
                sortableTypes: [],
                crossDockOnly: false
            }],
            path: `/sorting-center/${sortingCenterId}/sortables?sortableTypes=&sortableStatusesLeafs=&sortableStatuses=&sortableBarcode=${encodeURIComponent(value)}&outboundIdTitle=&groupingDirectionId=&groupingDirectionName=`
        };
    }

    const response = await fetch(baseUrl, {
        method: 'POST',
        headers: {
            'accept': '*/*',
            'accept-language': 'ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7',
            'content-type': 'application/json',
            'sec-ch-ua': '"Chromium";v="152", "Not?A_Brand";v="24", "Google Chrome";v="152"',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': '"Windows"',
            'sec-fetch-dest': 'empty',
            'sec-fetch-mode': 'cors',
            'sec-fetch-site': 'same-origin',
            'x-market-core-service': '<UNKNOWN>',
            'sk': token
        },
        body: JSON.stringify(body),
        credentials: 'include'
    });

    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    const json = await response.json();
    return json.results?.[0]?.data?.content || [];
}

//! Склонение слова "заказ"
function tpi_sto_pluralizeOrders(count) {
    const lastDigit = count % 10;
    const lastTwo = count % 100;
    if (lastTwo >= 11 && lastTwo <= 19) return `${count} заказов`;
    if (lastDigit === 1) return `${count} заказ`;
    if (lastDigit >= 2 && lastDigit <= 4) return `${count} заказа`;
    return `${count} заказов`;
}

//! Получение информации о городе по названию СЦ
function tpi_sto_getCityInfo(scName) {
    if (!scName) return null;
    const cityMapping = [
        { keywords: ['МК Воронеж'], display: 'СЦ Воронеж', id: 'voronezh' },
        { keywords: ['Липецк'], display: 'СЦ Липецк', id: 'lipetsk' },
        { keywords: ['Курск'], display: 'СЦ Курск', id: 'kursk' },
        { keywords: ['Белгород'], display: 'СЦ Белгород', id: 'belgorod' },
        { keywords: ['Грибки'], display: 'СЦ Грибки', id: 'gribki' },
        { keywords: ['Софьино'], display: 'Софьино ФФЦ', id: 'sofino' },
        { keywords: ['Тарный', 'Царицыно'], display: 'СЦ Тарный', id: 'tarn' },
        { keywords: ['Ростов'], display: 'СЦ Ростов', id: 'rostov' },
        { keywords: ['Тула'], display: 'СЦ МК Тула', id: 'tula' },
        { keywords: ['Строгино'], display: 'СЦ МК Строгино', id: 'strogino' },
        { keywords: ['Дзержинский'], display: 'СЦ Дзержинский', id: 'dzer' },
        { keywords: ['Ленинградская область, Бугры'], display: 'СПБ Бугры', id: 'spb' },
        { keywords: ['СЦ Домодедово'], display: 'СЦ Домодедово', id: 'evsc' },
        { keywords: ['СЦ МК Екатеринбург'], display: 'СЦ МК Екатеринбург', id: 'ekb' }
    ];
    for (const map of cityMapping) {
        if (map.keywords.some(kw => scName.includes(kw))) {
            return map;
        }
    }
    return null;
}

//! Отображение брака или предбрака, пошли все нахуй сосите жопу :D
function tpi_sto_formatDamgedType(damagedType){
    if(damagedType === 'DAMAGED'){
        return /*html*/`
            <div class="tpi-sto--sortable-damged-wrapper" tpi-sort-damged-type="brak">
                <i class="tpi-sto--sortable-damged-icon">${tpi_sto_icon_DAMAGED_brak}</i>
                <p class="tpi-sto--sortable-damged-title">Брак</p>
            </div>
        `
    }else if(damagedType === 'PRE_DAMAGED'){
        return /*html*/`
            <div class="tpi-sto--sortable-damged-wrapper" tpi-sort-damged-type="prebrak">
                <i class="tpi-sto--sortable-damged-icon">${tpi_sto_icon_DAMAGED_prebrak}</i>
                <p class="tpi-sto--sortable-damged-title">Предбрак</p>
            </div>
        `
    }else return ''
}

//! Контейнер есть ли тикет на брак
function tpi_sto_ticketCheckContainer(ticket){
    if(ticket === true){
        return /*html*/`
            <div class="tpi-sto--sortable-ticket-wrapper" hasTicket="true" tpi-tooltip-data="Есть тикет на брак">
                <i class="tpi-sto--sortable-ticket-icon">${tpi_sto_icon_ticket_TRUE}</i>
                <p class="tpi-sto--sortable-ticket-title">Тикет есть</p>
            </div>
        `
    }else if(ticket === false){
        return /*html*/`
            <div class="tpi-sto--sortable-ticket-wrapper" hasTicket="false" tpi-tooltip-data="Нет тикета на брак">
                <i class="tpi-sto--sortable-ticket-icon">${tpi_sto_icon_ticket_FALSE}</i>
                <p class="tpi-sto--sortable-ticket-title">Тикета нет</p>
            </div>
        `
    }else if(ticket === null){
        return /*html*/`
            <div class="tpi-sto--sortable-ticket-wrapper" hasTicket="loading">
                <i class="tpi-sto--sortable-ticket-icon tpi-sto--sortable-ticket-icon-skeleton"></i>
                <p class="tpi-sto--sortable-ticket-title">Проверка</p>
            </div>
        `
    }else return ''
}

function tpi_sto_buildActionsCell(item) {
    const actions = Array.isArray(item.actions) ? item.actions : [];
    if (!actions.length) return '';

    const sortingCenterId = tpi_sto_getSortingCenterId() || '';
    const sortableId = item.sortableId ?? '';
    const parts = [];

    if (actions.includes('QR')) {
        parts.push(/*html*/`
            <a href="https://logistics.market.yandex.ru/api/sorting-center/${sortingCenterId}/sortables/${sortableId}/cargo/qr" target="_blank" class="tpi-sto--sortable-action-button" tpi-tooltip-data="QR">
                <icon class="tpi-sto--sortable-avtion-icon">${tpi_sto_icon_QR_print}</icon>
            </a>
        `);
    }

    if (actions.includes('RESOLVE_PRE_DAMAGED')) {
        parts.push(/*html*/`
            <a href="https://hubs.market.yandex.ru/sorting-center/${sortingCenterId}/damaged-form?cargoId=${sortableId}" target="_blank" class="tpi-sto--sortable-action-button" tpi-sto-stortable-action="brak-fixate"  tpi-tooltip-data="Зафиксировать повреждение">
                <icon class="tpi-sto--sortable-avtion-icon">${tpi_sto_icon_DAMAGED_brak}</icon>
            </a>
        `);
    }

    if (actions.includes('UNMARK_PRE_DAMAGED')) {
        parts.push(/*html*/`
            <button class="tpi-sto--sortable-action-button" tpi-sto-stortable-action="remove-predbrak" tpi-tooltip-data="Снять предбрак">
                <icon class="tpi-sto--sortable-avtion-icon">${tpi_sto_icon_DAMAGED_brak_remove}</icon>
            </button>
        `);
    }

    return parts.join('');
}

//! Построение строки таблицы из одного элемента
function tpi_sto_buildTableRow(item, index, hasAnyActions, groupSize = 1, groupPos = 0) {
    const sortingCenterId = tpi_sto_getSortingCenterId() || '';
    const sortableId = item.sortableId ?? '';
    const damagedStatus = item.damagedStatus ?? '';
    const groupCode = item.groupCode ?? '';
    const sortableBarcode = item.sortableBarcode ?? '';
    const sortableType = item.sortableType ?? '';
    const stageDisplayName = item.stageDisplayName ?? '';
    const stageSystemName = item.stageSystemName ?? '';
    const status = item.status ?? '';
    const lotExternalId = item.lotExternalId ?? '';
    const placesCount = item.placesCount ?? 0;
    const cellName = item.cellName ?? '';
    const address = item.cellAddress ?? '';
    const inboundExternalId = item.inboundExternalId ?? '';
    const outboundExternalId = item.outboundExternalId ?? '';
    const destinationNameFrom = (typeof item.destinationNameFrom === 'string' && item.destinationNameFrom)
        ? item.destinationNameFrom
        : (item.destinationNameFrom?.name ?? item.destinationNameFrom?.encryptedPersonalFullNameId ?? '');
    const destinationNameTo = (typeof item.destinationNameTo === 'string' && item.destinationNameTo)
        ? item.destinationNameTo
        : (item.destinationNameTo?.name ?? '');
    const groupingDirection = item.groupingDirections?.[0]?.readableName ?? '';
    const createdAt = item.createdAt ? new Date(item.createdAt) : null;
    const arrivedDateTime = item.arrivedDateTime ? new Date(item.arrivedDateTime) : null;
    const shippedDateTime = item.shippedDateTime ? new Date(item.shippedDateTime) : null;
    const plannedShipmentDateTime = item.plannedShipmentDateTime ? new Date(item.plannedShipmentDateTime) : null;

    const formatDate = (date) => date ? date.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '';
    const formatTime = (date) => date ? date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '';

    const typeDisplay = typeMap[sortableType] || sortableType || 'null';
    const typeIcon = typeIconMap[sortableType] || tpi_sto_icon_TYPE_UNKNOWN;
    const statusDisplay = statusMap[status] || status || 'null';
    const statusIcon = statusIconMap[status] || tpi_sto_icon_STATUS_hran;
    const statusIconAttrs = tpi_sto_getStatusIconAttrs(item.stageSystemName);
    const extendedStatusAttr = statusIconAttrs.extendedStatus;
    const statusDirection = statusIconAttrs.direction;

    const nullCell = `<td class="tpi-sto--table-tbody-item"><div class="tpi-sto--table-tbody-data"><p class="tpi-sto--table-null-data">null</p></div></td>`;

    const createTextCell = (value) => {
        if (!value) return nullCell;
        return /*html*/`
            <td class="tpi-sto--table-tbody-item">
                <div class="tpi-sto--table-tbody-data">
                    <p class="tpi-sto--table-tbody-data-sortable-type">${value}</p>
                </div>
            </td>
        `;
    };

    const createLinkCell = (value, url, icon = '') => {
        if (!value) return nullCell;
        const iconHtml = icon ? `<i class="tpi-sto--table-icon">${icon}</i>` : '';
        return /*html*/`
            <td class="tpi-sto--table-tbody-item">
                <div class="tpi-sto--table-tbody-data">
                    <a href="${url}" target="_blank" class="tpi-sto--table-tbody-data-link" tpi-sto-search-anchor="link">${iconHtml}${value}</a>
                </div>
            </td>
        `;
    };

    const rowIndexCell = (() => {
        const isMulti = groupSize > 1;
        if (!isMulti) {
            return /*html*/`
                <td class="tpi-sto--table-tbody-item tpi-sto--table-tbody-item-sticky">
                    <div class="tpi-sto--table-tbody-data">
                        <p class="tpi-sto--table-tbody-data-row-indx" tpi-row-index="${index}" tpi-sto-search-anchor="rowIndex">${index}</p>
                    </div>
                </td>
            `;
        }
        if (groupPos === 0) {
            return /*html*/`
                <td class="tpi-sto--table-tbody-item tpi-sto--table-tbody-item-sticky">
                    <div class="tpi-sto--table-tbody-data">
                        <p class="tpi-sto--table-tbody-data-row-indx" tpi-row-index="${index}" tpi-sto-multiple-line="first" tpi-sto-search-anchor="rowIndex">${index}</p>
                    </div>
                </td>
            `;
        }
        const position = groupPos === groupSize - 1 ? 'last' : 'middle';
        return /*html*/`
            <td class="tpi-sto--table-tbody-item tpi-sto--table-tbody-item-sticky">
                <div class="tpi-sto--table-tbody-data">
                    <icon class="tpi-sto--table-tbody-data-row-indx-multiple" tpi-row-index="${index}" tpi-sto-multiple-line="${position}" tpi-sto-search-anchor="rowIndex">${tpi_sto_icon_status_MULTIPLE}</icon>
                </div>
            </td>
        `;
    })();

    const sortableCell = /*html*/`
        <td class="tpi-sto--table-tbody-item tpi-sto--table-tbody-item-sticky">
            <div class="tpi-sto--table-tbody-data-sortable">
                <button class="tpi-sto--table-action-button-shrinker">${tpi_sto_icon_settings_hide_actions}</button>
                <div class="tpi-sto--table-sortable-actions">
                    <button class="tpi-sto--table-action-button" tpi-action-type="copy">${tpiIcon__copy}</button>
                    <button class="tpi-sto--table-action-button" tpi-action-type="copy-mono">${tpiIcon__copyMono}</button>
                    <button class="tpi-sto--table-action-button" tpi-action-type="scan-download">${tpiIcon__scanDownload}</button>
                    <button class="tpi-sto--table-action-button" tpi-action-type="copy-sortable">${tpiIcon__copySortable}</button>
                </div>
                <div class="tpi-sto--sortable-data-wrapper tpi-sto--sortable-id-data-wrapper">
                    <a href="https://logistics.market.yandex.ru/sorting-center/${sortingCenterId}/sortables/${sortableId}" target="_blank" class="tpi-sto--sortable-data-link" tpi-tooltip-data="гм: ${sortableBarcode}" tpi-sto-search-anchor="sortableBarcode">
                        <p>${sortableBarcode}</p>
                    </a>
                    <div class="tpi-sto--sortable-extra-info-wrapper">
                        ${tpi_sto_formatDamgedType(damagedStatus)}
                        ${damagedStatus === 'PRE_DAMAGED' ? tpi_sto_ticketCheckContainer(null) : ''}
                    </div>
                </div>
            </div>
        </td>
    `;

    const orderCell = (() => {
        //! Типы, для которых показываем количество заказов
        const orderCountTypes = ['PALLET', 'BATCH', 'POLYBOX'];
        if (orderCountTypes.includes(sortableType) && item.ordersCount !== undefined && item.ordersCount !== null) {
            const count = item.ordersCount;
            const text = tpi_sto_pluralizeOrders(count);
            return /*html*/`
                <td class="tpi-sto--table-tbody-item">
                    <div class="tpi-sto--table-tbody-data">
                        <p class="tpi-sto--table-tbody-data-sortable-type" tpi-sto-search-anchor="ordersCount">${text}</p>
                    </div>
                </td>
            `;
        }
        //! Для остальных – ссылка на groupCode
        if (!groupCode) return nullCell;
        return /*html*/`
            <td class="tpi-sto--table-tbody-item">
                <div class="tpi-sto--table-tbody-data">
                    <a href="https://logistics.market.yandex.ru/sorting-center/${sortingCenterId}/orders/${groupCode}" class="tpi-sto--table-tbody-data-link" tpi-sto-search-anchor="groupCode">
                        <p class="tpi-sto--table-tbody-data-short-text" tpi-tooltip-data="${groupCode}">${groupCode}</p>
                    </a>
                </div>
            </td>
        `;
    })();

    const typeCell = (() => {
        if (!sortableType) return nullCell;
        return /*html*/`
            <td class="tpi-sto--table-tbody-item">
                <div class="tpi-sto--table-tbody-data" tpi-tooltip-data="${typeDisplay}">
                    <i class="tpi-sto--table-tbody-data-icon">${typeIcon}</i>
                    <p class="tpi-sto--table-tbody-data-sortable-type" tpi-sto-search-anchor="sortableType">${typeDisplay}</p>
                </div>
            </td>
        `;
    })();

    const extendedStatusCell = (() => {
        if (!stageDisplayName) return nullCell;
        return /*html*/`
        <td class="tpi-sto--table-tbody-item">
            <div class="tpi-sto--table-tbody-data" tpi-tooltip-data="${stageDisplayName}">
                <div class="tpi-sto--table-extanded-sortable-status-icon-wrapper">
                    <i class="tpi-sto--table-extanded-sortable-status-icon" sto-extended-status="${extendedStatusAttr}" tpi-sto-status-direction="${statusDirection}" tpi-sto-raw-status-name="${stageSystemName}" tpi-sto-search-anchor="stageDisplayName"></i>
                </div>
                <p class="tpi-sto--table-tbody-data-sortable-extended-status">${stageDisplayName}</p>
            </div>
        </td>
        `;
    })();

    const statusCell = (() => {
        if (!status) return nullCell;
        return /*html*/`
            <td class="tpi-sto--table-tbody-item">
                <div class="tpi-sto--table-tbody-data">
                    <i class="tpi-sto--table-tbody-data-icon">${statusIcon}</i>
                    <p class="tpi-sto--table-tbody-data-sortable-status" tpi-sto-search-anchor="statusDisplay">${statusDisplay}</p>
                </div>
            </td>
        `;
    })();

    const parentCell = (() => {
        if (!lotExternalId) return nullCell;
        const url = `https://logistics.market.yandex.ru/sorting-center/${sortingCenterId}/sortables?sortableBarcode=${lotExternalId}`;
        const upper = String(lotExternalId).toUpperCase();
        const needsExtra = upper.startsWith('F1') || upper.startsWith('F2') || upper.startsWith('F3') || upper.startsWith('F6');

        return /*html*/`
            <td class="tpi-sto--table-tbody-item">
                <div class="tpi-sto--table-tbody-data tpi-sto--table-tbody-data-verticle">
                    <a href="${url}" target="_blank" class="tpi-sto--table-tbody-data-link" tpi-sto-search-anchor="lotExternalId">
                        ${lotExternalId}
                    </a>
                    ${needsExtra
                        ? `<p class="tpi-sto--table-tbody-data-extra-loading">Поиск дополнительных данных</p>`
                        : ''}
                </div>
            </td>
        `;
    })();

    const placesCell = (() => {
        if (!placesCount) return nullCell;
        const url = `https://logistics.market.yandex.ru/sorting-center/${sortingCenterId}/sortables?lotSortableId=${sortableId}&sortableTypes=&sortableStatusesLeafs=`;
        return /*html*/`
            <td class="tpi-sto--table-tbody-item">
                <div class="tpi-sto--table-tbody-data">
                    <a href="${url}" target="_blank" class="tpi-sto--table-tbody-data-link" tpi-sto-search-anchor="placesCount">
                        <i>${tpi_sto_icon_TYPE_place}</i>
                        ${placesCount}
                    </a>
                </div>
            </td>
        `;
    })();

    const cellNameCell = createTextCell(cellName);
    const addressCell = createTextCell(address);

    const inboundCell = (() => {
        if (!inboundExternalId) return nullCell;
        const url = `https://sorting-center.logistics.yandex.ru/sorting-center/${sortingCenterId}/inbounds?externalIdQuery=${inboundExternalId}`;
        return /*html*/`
            <td class="tpi-sto--table-tbody-item">
                <div class="tpi-sto--table-tbody-data">
                    <a href="${url}" target="_blank" style="max-width: 122px;" class="tpi-sto--table-tbody-data-link" tpi-sto-search-anchor="placesCount">
                        <i>${tpi_sto_icon_inbound}</i>
                        <p class="tpi-sto--table-tobdy-data-short-text">${inboundExternalId}</p>
                    </a>
                </div>
            </td>
        `;
    })();
    const outboundCell = (() => {
        if (!outboundExternalId) return nullCell;
        const url = `https://logistics.market.yandex.ru/sorting-center/${sortingCenterId}/outbounds?query=${outboundExternalId}`;
        return /*html*/`
            <td class="tpi-sto--table-tbody-item">
                <div class="tpi-sto--table-tbody-data">
                    <a href="${url}" target="_blank" style="max-width: 122px;" class="tpi-sto--table-tbody-data-link" tpi-sto-search-anchor="placesCount">
                        <i>${tpi_sto_icon_outbound}</i>
                        <p class="tpi-sto--table-tobdy-data-short-text">${outboundExternalId}</p>
                    </a>
                </div>
            </td>
        `;
    })();
    
    const fromCell = (() => {
        if (!destinationNameFrom) return nullCell;

        const isPvzFrom = destinationNameFrom.includes('Пункт выдачи заказов Яндекс Маркета');
        const displayFrom = isPvzFrom ? 'ПВЗ Яндекс Маркет' : destinationNameFrom;
        const pvzIconHtml = isPvzFrom
            ? `<i class="tpi-sto--table-tbody-data-pvz-icon">${tpi_sto_icon_pvz}</i>`
            : '';

        const cityInfo = tpi_sto_getCityInfo(destinationNameFrom);
        const iconHtml = cityInfo ? `<icon class="tpi-sort-table-sc-icon" tpi-sort-city-id="${cityInfo.id}"></icon>` : '';
        const courierIconHtml = item._isEncryptedFrom ? `<i class="tpi-sto--table-tbody-data-courier-icon">${tpi_sto_icon_person}</i>` : '';
        return /*html*/`
            <td class="tpi-sto--table-tbody-item">
                <div class="tpi-sto--table-tbody-data tpi-sto--table-tbody-data-multiple-lines-text" tpi-tooltip-data="${tooltipFix(destinationNameFrom)}">
                    ${iconHtml}
                    ${courierIconHtml}
                    ${pvzIconHtml}
                    <p class="tpi-sto--table-tbody-data-sortable-type" tpi-sto-search-anchor="destinationNameFrom">${displayFrom}</p>
                </div>
            </td>
        `;
    })();

    const toCell = (() => {
        if (!destinationNameTo) return nullCell;

        const isPvzTo = destinationNameTo.includes('Пункт выдачи заказов Яндекс Маркета');
        const displayTo = isPvzTo ? 'ПВЗ Яндекс Маркет' : destinationNameTo;
        const pvzIconHtml = isPvzTo
            ? `<i class="tpi-sto--table-tbody-data-pvz-icon">${tpi_sto_icon_pvz}</i>`
            : '';

        const cityInfo = tpi_sto_getCityInfo(destinationNameTo);
        const iconHtml = cityInfo ? `<icon class="tpi-sort-table-sc-icon" tpi-sort-city-id="${cityInfo.id}"></icon>` : '';
        const courierIconHtml = item._isEncryptedTo ? `<i class="tpi-sto--table-tbody-data-courier-icon">${tpi_sto_icon_person}</i>` : '';
        return /*html*/`
            <td class="tpi-sto--table-tbody-item">
                <div class="tpi-sto--table-tbody-data tpi-sto--table-tbody-data-multiple-lines-text" tpi-tooltip-data="${tooltipFix(destinationNameTo)}">
                    ${iconHtml}
                    ${courierIconHtml}
                    ${pvzIconHtml}
                    <p class="tpi-sto--table-tbody-data-sortable-type" tpi-sto-search-anchor="destinationNameTo">${displayTo}</p>
                </div>
            </td>
        `;
    })();

    const groupingCell = (() => {
        if (!groupingDirection) return nullCell;
        return /*html*/`
            <td class="tpi-sto--table-tbody-item">
                <div class="tpi-sto--table-tbody-data tpi-sto--table-tbody-data-multiple-lines-text" tpi-tooltip-data="${tooltipFix(groupingDirection)}">
                    <p class="tpi-sto--table-tbody-data-sortable-type" tpi-sto-search-anchor="groupingDirections">${groupingDirection}</p>
                </div>
            </td>
        `;
    })();

    const createdCell = (() => {
        if (!createdAt) return nullCell;
        const date = formatDate(createdAt);
        const time = formatTime(createdAt);
        return /*html*/`
            <td class="tpi-sto--table-tbody-item">
                <div class="tpi-sto--table-tbody-data" tpi-sto-search-anchor="createdAtDate">
                    <i class="tpi-sto--table-tbody-data-icon">${tpi_sto_icon_calendar}</i>
                    <p class="tpi-sto--table-tbody-data-sortable-status">${date}</p>
                </div>
                <div class="tpi-sto--table-tbody-data" tpi-sto-search-anchor="createdAtTime">
                    <i class="tpi-sto--table-tbody-data-icon">${tpi_sto_icon_clock}</i>
                    <p class="tpi-sto--table-tbody-data-sortable-status">${time}</p>
                </div>
            </td>
        `;
    })();

    const arrivedCell = (() => {
        if (!arrivedDateTime) return nullCell;
        const date = formatDate(arrivedDateTime);
        const time = formatTime(arrivedDateTime);
        return /*html*/`
            <td class="tpi-sto--table-tbody-item">
                <div class="tpi-sto--table-tbody-data" tpi-sto-search-anchor="arrivedDate">
                    <i class="tpi-sto--table-tbody-data-icon">${tpi_sto_icon_calendar}</i>
                    <p class="tpi-sto--table-tbody-data-sortable-status">${date}</p>
                </div>
                <div class="tpi-sto--table-tbody-data" tpi-sto-search-anchor="arrivedTime">
                    <i class="tpi-sto--table-tbody-data-icon">${tpi_sto_icon_clock}</i>
                    <p class="tpi-sto--table-tbody-data-sortable-status">${time}</p>
                </div>
            </td>
        `;
    })();

    const shippedCell = (() => {
        if (!shippedDateTime) return nullCell;
        const date = formatDate(shippedDateTime);
        const time = formatTime(shippedDateTime);
        return /*html*/`
            <td class="tpi-sto--table-tbody-item">
                <div class="tpi-sto--table-tbody-data" tpi-sto-search-anchor="shippedDate"><i class="tpi-sto--table-tbody-data-icon">${tpi_sto_icon_calendar}</i><p class="tpi-sto--table-tbody-data-sortable-status">${date}</p></div>
                <div class="tpi-sto--table-tbody-data" tpi-sto-search-anchor="shippedTime"><i class="tpi-sto--table-tbody-data-icon">${tpi_sto_icon_clock}</i><p class="tpi-sto--table-tbody-data-sortable-status">${time}</p></div>
            </td>
        `;
    })();

    const plannedShipmentCell = (() => {
        if (!plannedShipmentDateTime) return nullCell;
        const date = formatDate(plannedShipmentDateTime);
        const time = formatTime(plannedShipmentDateTime);
        return /*html*/`
            <td class="tpi-sto--table-tbody-item">
                <div class="tpi-sto--table-tbody-data" tpi-sto-search-anchor="plannedShippedDate"><i class="tpi-sto--table-tbody-data-icon">${tpi_sto_icon_calendar}</i><p class="tpi-sto--table-tbody-data-sortable-status">${date}</p></div>
                <div class="tpi-sto--table-tbody-data" tpi-sto-search-anchor="plannedShippedTime"><i class="tpi-sto--table-tbody-data-icon">${tpi_sto_icon_clock}</i><p class="tpi-sto--table-tbody-data-sortable-status">${time}</p></div>
            </td>
        `;
    })();

    const actionsCell = hasAnyActions
        ? (() => {
            const inner = tpi_sto_buildActionsCell(item);
            if (!inner) return /*html*/`
                <td class="tpi-sto--table-tbody-item tpi-sto--table-tbody-item-actions">
                    <div class="tpi-sto--table-tbody-data">
                        <!--<p class="tpi-sto--table-null-data">null</p>-->
                    </div>
                </td>
                `;
            // if (!inner) return ``
            return /*html*/`
                <td class="tpi-sto--table-tbody-item tpi-sto--table-tbody-item-actions">
                    <div class="tpi-sto--table-tbody-data" tpi-sto-search-anchor="actions">
                        ${inner}
                    </div>
                </td>
            `;
        })()
        : '';

    return /*html*/`
        <tr class="tpi-sto--table-tbody" tpi-sto-row-index="${index}" tpi-sto-sortable-id="${sortableId}" tpi-sto-group-code="${groupCode}" tpi-sto-sortable-barcode="${sortableBarcode}" tpi-sto-sortable-type="${sortableType}">
            ${rowIndexCell}
            ${sortableCell}
            ${orderCell}
            ${typeCell}
            ${extendedStatusCell}
            ${statusCell}
            ${parentCell}
            ${placesCell}
            ${cellNameCell}
            ${addressCell}
            ${inboundCell}
            ${outboundCell}
            ${fromCell}
            ${toCell}
            ${groupingCell}
            ${createdCell}
            ${arrivedCell}
            ${shippedCell}
            ${plannedShipmentCell}
            ${actionsCell}
        </tr>
    `;
}

//! Построение строки-заглушки, если по запросу нет данных
function tpi_sto_buildNoDataRow(value, index) {
    const rowIndexCell = /*html*/`
        <td class="tpi-sto--table-tbody-item tpi-sto--table-tbody-item-sticky">
            <div class="tpi-sto--table-tbody-data">
                <p class="tpi-sto--table-tbody-data-row-indx" tpi-row-index="${index}" tpi-sto-search-anchor="rowIndex">${index}</p>
            </div>
        </td>`;

    return /*html*/`
        <tr class="tpi-sto--table-tbody" tpi-sto-no-data tpi-sto-row-index="${index}">
            ${rowIndexCell}
            <td class="tpi-sto--table-tbody-item tpi-sto--table-tbody-item-no-data">
                <div class="tpi-sto--table-tbody-data-sortable">
                    <p class="tpi-sto--table-no-data-text">Ошибка поиска</p>
                    <icon class="tpi-sto--table-no-data-icon">${tpi_sto_icon_no_data}</icon>
                    <div class="tpi-sto--sortable-data-wrapper tpi-sto--sortable-id-data-wrapper">
                        <p>${value}</p>
                    </div>
                </div>
            </td>
            <td class="tpi-sto--table-tbody-item" colspan="100">
                <div class="tpi-sto--table-tbody-data">
                    <p>Нет информации по данному запросу</p>
                </div>
            </td>
        </tr>
    `;
}

//! Синхронизация left второй sticky-ячейки с шириной первой sticky-ячейки
function tpi_sto_updateStickyOffset() {
    const table = document.querySelector('.tpi-sto--table-data-output');
    if (!table) return;

    const theadFirst = table.querySelector('.tpi-sto--table-thead-item-sticky:nth-child(1)');
    if (!theadFirst) return;

    const offset = Math.round(theadFirst.getBoundingClientRect().width);

    const theadSecond = table.querySelector('.tpi-sto--table-thead-item-sticky:nth-child(2)');
    if (theadSecond) {
        theadSecond.style.left = offset + 'px';
    }

    table
        .querySelectorAll('.tpi-sto--table-tbody > .tpi-sto--table-tbody-item-sticky:nth-child(2)')
        .forEach(cell => {
            cell.style.left = offset + 'px';
        });
    table
        .querySelectorAll('.tpi-sto--table-tbody > .tpi-sto--table-tbody-item-no-data')
        .forEach(cell => {
            cell.style.left = offset + 'px';
        });
}

//! Помечает th и td колонок, целиком состоящих из null-ячеек
function tpi_sto_computeEmptyColumns() {
    const table = document.querySelector('.tpi-sto--table-data-output');
    if (!table) return;

    const thead = table.querySelector('.tpi-sto--table-thead-wrapper');
    const tbody = table.querySelector('.tpi-sto--table-tbody-wrapper');
    if (!thead || !tbody) return;

    const headCells = Array.from(thead.querySelectorAll('.tpi-sto--table-thead-item'));
    if (!headCells.length) return;

    const dataRows = Array.from(tbody.querySelectorAll('.tpi-sto--table-tbody:not([tpi-sto-no-data])'));
    if (!dataRows.length) {
        headCells.forEach(th => th.removeAttribute('tpi-empty-column'));
        tbody.querySelectorAll('[tpi-empty-column]').forEach(el => el.removeAttribute('tpi-empty-column'));
        return;
    }

    const rowsCells = dataRows.map(row => Array.from(row.querySelectorAll(':scope > td')));

    headCells.forEach(th => th.removeAttribute('tpi-empty-column'));
    tbody.querySelectorAll('[tpi-empty-column]').forEach(el => el.removeAttribute('tpi-empty-column'));

    const totalCols = headCells.length;

    for (let col = 0; col < totalCols; col++) {
        if (col === 0 || col === 1) continue;

        let isEmpty = true;
        let hasCell = false;

        for (const cells of rowsCells) {
            const td = cells[col];
            if (!td) { isEmpty = false; break; }
            hasCell = true;
            if (!td.querySelector('.tpi-sto--table-null-data')) {
                isEmpty = false;
                break;
            }
        }

        if (isEmpty && hasCell) {
            headCells[col]?.setAttribute('tpi-empty-column', '');
            for (const cells of rowsCells) {
                cells[col]?.setAttribute('tpi-empty-column', '');
            }
        }
    }
}

//! Однократная инъекция CSS для скрытия столбца индекса строки
function tpi_sto_injectRowIndexStyles() {
    if (document.getElementById('tpi-sto-row-index-styles')) return;
    const style = document.createElement('style');
    style.id = 'tpi-sto-row-index-styles';
    style.textContent = `
        .tpi-sto--table-thead-wrapper[tpi-hide-row-index] .tpi-sto--table-thead-item-sticky:first-child,
        .tpi-sto--table-tbody-wrapper[tpi-hide-row-index] .tpi-sto--table-tbody > td:first-child {
            display: none;
        }
    `;
    document.head.appendChild(style);
}

//! Применить видимость столбца индекса строки
function tpi_sto_applyRowIndexVisibility(visible) {
    tpi_sto_injectRowIndexStyles();

    const table = document.querySelector('.tpi-sto--table-data-output');
    if (!table) return;

    const thead = table.querySelector('.tpi-sto--table-thead-wrapper');
    const tbody = table.querySelector('.tpi-sto--table-tbody-wrapper');

    if (thead) {
        visible
            ? thead.removeAttribute('tpi-hide-row-index')
            : thead.setAttribute('tpi-hide-row-index', '');
    }
    if (tbody) {
        visible
            ? tbody.removeAttribute('tpi-hide-row-index')
            : tbody.setAttribute('tpi-hide-row-index', '');
    }

    const secondTheadSticky = thead?.querySelectorAll('.tpi-sto--table-thead-item-sticky')[1];

    if (visible) {
        //! Показали — один раз пересчитываем от ширины первой ячейки
        if (typeof tpi_sto_updateStickyOffset === 'function') {
            tpi_sto_updateStickyOffset();
        }
    } else {
        //! Скрыли — второй sticky уходит на left: 0 (делаем один раз)
        if (secondTheadSticky) secondTheadSticky.style.left = '0px';

        if (tbody) {
            tbody
                .querySelectorAll('.tpi-sto--table-tbody > .tpi-sto--table-tbody-item-sticky:nth-child(2)')
                .forEach(cell => { cell.style.left = '0px'; });

            tbody
                .querySelectorAll('.tpi-sto--table-tbody > .tpi-sto--table-tbody-item-no-data')
                .forEach(cell => { cell.style.left = '0px'; });
        }
    }
}

const tpi_sto_barcodeOnlyTypes = new Set([
    'BATCH',
    'POLYBOX',
    'POLYBOX_CAP',
    'POLYBOX_TRAY',
    'ORPHAN_PALLET',
    'PALLET'
]);

//! Копирование данных таблицы в буфер обмена
function tpi_sto_copyTableData(copyType = 'default') {
    const tbody = document.querySelector('.tpi-sto--table-tbody-wrapper');
    if (!tbody) return;

    const rows = tbody.querySelectorAll('.tpi-sto--table-tbody');
    if (!rows.length) {
        if (typeof tpiNotification !== 'undefined' && tpiNotification.show) {
            tpiNotification.show('Копирование', 'error', 'Таблица пуста');
        }
        return;
    }

    const lines = [];

    rows.forEach((row) => {
        const groupCode = (row.getAttribute('tpi-sto-group-code') || '').trim();
        const sortableBarcode = (row.getAttribute('tpi-sto-sortable-barcode') || '').trim();
        const sortableType = (row.getAttribute('tpi-sto-sortable-type') || '').trim();

        if (!sortableBarcode) return;

        const isBarcodeOnly = tpi_sto_barcodeOnlyTypes.has(sortableType);

        if (isBarcodeOnly || !groupCode) {
            //! Только ШК
            lines.push(copyType === 'mono' ? `\`${sortableBarcode}\`` : sortableBarcode);
        } else {
            //! groupCode (sortableBarcode)
            lines.push(
                copyType === 'mono'
                    ? `\`${groupCode}\` (\`${sortableBarcode}\`)`
                    : `${groupCode} (${sortableBarcode})`
            );
        }
    });

    if (!lines.length) {
        if (typeof tpiNotification !== 'undefined' && tpiNotification.show) {
            tpiNotification.show('Копирование', 'error', 'Нет данных для копирования');
        }
        return;
    }

    tpi_sto_copyToClipboard(lines.join('\n'));
}

//! Вспомогательная функция копирования в буфер обмена
async function tpi_sto_copyToClipboard(text) {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
        } else {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.top = '-9999px';
            ta.style.left = '-9999px';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.focus();
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
        }

        if (typeof tpiNotification !== 'undefined' && tpiNotification.show) {
            tpiNotification.show('Копирование', 'success', 'Данные скопированы в буфер обмена');
        }
    } catch (e) {
        console.error('[tpi-sto] copy error:', e);
        if (typeof tpiNotification !== 'undefined' && tpiNotification.show) {
            tpiNotification.show('Копирование', 'error', 'Не удалось скопировать данные');
        }
    }
}

//! Инициализация обработчиков кнопок копирования
function tpi_sto_initCopyButtons() {
    const buttons = document.querySelectorAll('.tpi-sto--copy-order-data');
    if (!buttons.length) return;

    buttons.forEach((btn) => {
        //! Защита от повторного навешивания
        if (btn.hasAttribute('tpi-sto-copy-listener')) return;
        btn.setAttribute('tpi-sto-copy-listener', 'true');

        btn.addEventListener('click', () => {
            const type = btn.getAttribute('tpi-sto-copy-type') || 'default';
            tpi_sto_copyTableData(type);
        });
    });
}

//! Инициализация обработчиков кнопок действий в строках таблицы
function tpi_sto_initTableActionButtons() {
    const tbody = document.querySelector('.tpi-sto--table-tbody-wrapper');
    if (!tbody) return;
    if (tbody.hasAttribute('tpi-sto-row-actions-listener')) return;
    tbody.setAttribute('tpi-sto-row-actions-listener', 'true');

    tbody.addEventListener('click', (e) => {
        const btn = e.target.closest('.tpi-sto--table-action-button');
        if (!btn) return;

        const actionType = btn.getAttribute('tpi-action-type');
        const row = btn.closest('.tpi-sto--table-tbody');
        if (!row) return;

        const groupCode = (row.getAttribute('tpi-sto-group-code') || '').trim();
        const sortableBarcode = (row.getAttribute('tpi-sto-sortable-barcode') || '').trim();
        const sortableId = (row.getAttribute('tpi-sto-sortable-id') || '').trim();

        if (actionType === 'copy') {
            const text = groupCode ? `${groupCode} (${sortableBarcode})` : sortableBarcode;
            tpi_sto_copyToClipboard(text);
        } else if (actionType === 'copy-mono') {
            const text = groupCode
                ? `\`${groupCode}\` (\`${sortableBarcode}\`)`
                : `\`${sortableBarcode}\``;
            tpi_sto_copyToClipboard(text);
        } else if (actionType === 'scan-download') {
            if (!sortableId) return;
            const sortingCenterId = tpi_sto_getSortingCenterId();
            if (!sortingCenterId) return;
            const url = `https://logistics.market.yandex.ru/api/sorting-center/${sortingCenterId}/sortable/scanlog?sortableId=${sortableId}`;
            const a = document.createElement('a');
            a.href = url;
            a.download = '';
            a.style.display = 'none';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        } else if (actionType === 'copy-sortable') {
            if (!sortableBarcode) return;
            tpi_sto_copyToClipboard(sortableBarcode);
        }
    });
}

//! Дополнительный поиск данных по родительским грузоместам (lotExternalId),
async function tpi_sto_fetchExtraParentData(tbody, sortingCenterId, token) {
    const loadingEls = tbody.querySelectorAll('.tpi-sto--table-tbody-data-extra-loading');
    if (!loadingEls.length) return;

    //! 1. Собираем уникальные lotExternalId из строк с лоадером
    const uniqueIds = new Set();
    loadingEls.forEach(el => {
        const wrapper = el.closest('.tpi-sto--table-tbody-data-verticle');
        if (!wrapper) return;
        const link = wrapper.querySelector('a[tpi-sto-search-anchor="lotExternalId"]');
        if (!link) return;
        const id = link.textContent.trim();
        if (id) uniqueIds.add(id);
    });
    if (!uniqueIds.size) return;

    //! 2. Батчево тянем данные по каждому уникальному id
    const resultMap = new Map();

    await asyncPool(20, Array.from(uniqueIds), async (lotId) => {
        let inbound = '';
        let outbound = '';
        try {
            const data = await tpi_sto_fetchData(2, lotId, sortingCenterId, token);
            if (Array.isArray(data)) {
                for (const item of data) {
                    if (!inbound && item.inboundExternalId) inbound = item.inboundExternalId;
                    if (!outbound && item.outboundExternalId) outbound = item.outboundExternalId;
                    if (inbound && outbound) break;
                }
            }
        } catch (e) {
            //! тихо игнорируем — просто не будет доп. ссылок
        }
        resultMap.set(lotId, { inbound, outbound });
    });

    //! 3. Обновляем DOM: заменяем лоадер на wrapper со ссылками (или удаляем лоадер)
    loadingEls.forEach(el => {
        const wrapper = el.closest('.tpi-sto--table-tbody-data-verticle');
        if (!wrapper) { el.remove(); return; }

        const link = wrapper.querySelector('a[tpi-sto-search-anchor="lotExternalId"]');
        if (!link) { el.remove(); return; }

        const lotId = link.textContent.trim();
        const info = resultMap.get(lotId);

        if (!info || (!info.inbound && !info.outbound)) {
            el.remove();
            return;
        }

        const extraWrapper = document.createElement('div');
        extraWrapper.className = 'tpi-sto--table-tbody-data-extra-wrapper';

        let html = '';
        if (info.inbound) {
            html += /*html*/`
                <a href="https://sorting-center.logistics.yandex.ru/sorting-center/${sortingCenterId}/inbounds?externalIdQuery=${encodeURIComponent(info.inbound)}"
                    target="_blank"
                    class="tpi-sto--table-tbody-data-link"
                    tpi-tooltip-data="Номер поставки:\n${info.inbound}"
                    tpi-sto-search-anchor="link"
                    tpi-sto-link-type="extraInbound">
                    <icon class="tpi-sto--table-tbody-data-link-icon">${tpi_sto_icon_inbound}</icon>
                    <p class="tpi-sto--table-tbody-data-link-text">${info.inbound}</p>
                </a>
            `;
        }
        if (info.outbound) {
            html += /*html*/`
                <a href="https://logistics.market.yandex.ru/sorting-center/${sortingCenterId}/outbounds?query=${encodeURIComponent(info.outbound)}"
                    target="_blank"
                    class="tpi-sto--table-tbody-data-link"
                    tpi-tooltip-data="Номер отгрузки:\n${info.outbound}"
                    tpi-sto-search-anchor="link"
                    tpi-sto-link-type="extraOutbound">
                    <icon class="tpi-sto--table-tbody-data-link-icon">${tpi_sto_icon_outbound}</icon>
                    <p class="tpi-sto--table-tbody-data-link-text">${info.outbound}</p>
                </a>
            `;
        }

        extraWrapper.innerHTML = html;
        el.replaceWith(extraWrapper);
    });
}

//! Основная функция обработки поиска с токеном
async function tpi_sto_handleSearch() {
    const textarea = document.querySelector('.tpi--sto-textarea-data-container');
    if (!textarea) return;

    const sortingCenterId = tpi_sto_getSortingCenterId();
    if (!sortingCenterId) {
        if (typeof tpiNotification !== 'undefined') {
            tpiNotification.show('Ошибка', 'error', 'Не удалось определить sortingCenterId');
        }
        return;
    }

    const token = await tpi_sto_waitForToken();
    if (!token) {
        if (typeof tpiNotification !== 'undefined') {
            tpiNotification.show('Ошибка', 'error', 'Токен не получен');
        }
        return;
    }

    const lines = textarea.value.split('\n').filter(line => line.trim() !== '');
    if (lines.length === 0) return;
    tpi_sto_setAllStatuses('searching');

    const tbody = document.querySelector('.tpi-sto--table-tbody-wrapper');
    if (!tbody) return;

    const extraCb = document.getElementById('tpi-sto--settings-option-10');
    if (extraCb && !extraCb.checked) {
        tbody.setAttribute('tpi-hide-extra-search', '');
    } else {
        tbody.removeAttribute('tpi-hide-extra-search');
    }

    tbody.innerHTML = '';

    const uniqueValues = [...new Set(lines.map(l => l.trim()))];
    const total = uniqueValues.length;

    const searchButton = document.querySelector('.tpi-sto--start-searching');
    const progressBar = searchButton.querySelector('.tpi-sto--start-searching-progress-bar');
    const pElement = searchButton.querySelector('p');

    let percentSpan = searchButton.querySelector('.tpi-sto--start-searching-percent');
    if (!percentSpan && pElement) {
        pElement.innerHTML = '<span class="tpi-sto--start-searching-percent">0%</span>';
        percentSpan = pElement.querySelector('.tpi-sto--start-searching-percent');
    } else if (!percentSpan && !pElement) {
        const newP = document.createElement('p');
        newP.innerHTML = '<span class="tpi-sto--start-searching-percent">0%</span>';
        searchButton.appendChild(newP);
        percentSpan = newP.querySelector('.tpi-sto--start-searching-percent');
    }

    searchButton.setAttribute('tpi-sto-serach-button-state', 'loading');
    searchButton.disabled = true;
    progressBar.style.width = '0%';
    if (percentSpan) percentSpan.textContent = '0%';

    let successCount = 0;
    let completed = 0;
    let displayPercent = 0;
    let animationId = null;
    let currentTarget = 0;

    const updateDisplay = (value) => {
        const clamped = Math.min(100, Math.max(0, value));
        progressBar.style.width = clamped + '%';
        if (percentSpan) percentSpan.textContent = clamped + '%';
    };

    const animateTo = (target) => {
        currentTarget = Math.min(100, Math.max(0, target));
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
        const start = displayPercent;
        const diff = currentTarget - start;
        if (diff === 0) return;
        const duration = 300;
        const startTime = performance.now();

        const step = (timestamp) => {
            const elapsed = timestamp - startTime;
            const progress = Math.min(1, elapsed / duration);
            const current = start + diff * progress;
            displayPercent = Math.round(current);
            updateDisplay(displayPercent);
            if (progress < 1) {
                animationId = requestAnimationFrame(step);
            } else {
                displayPercent = currentTarget;
                updateDisplay(displayPercent);
                animationId = null;
            }
        };
        animationId = requestAnimationFrame(step);
    };

    const updateProgress = () => {
        const percent = total === 0 ? 0 : Math.round((successCount / total) * 100);
        animateTo(percent);
    };

    const processValue = async (value) => {
        const type = tpi_sto_detectQueryType(value);
        let data = [];
        let isSuccess = false;

        //! Первый проход — по «родному» типу
        try {
            data = await tpi_sto_fetchData(type, value, sortingCenterId, token);
            isSuccess = true;
        } catch (_) {}

        //! Если первый проход ничего не дал — второй проход по альтернативному типу
        if (!isSuccess || !data || data.length === 0) {
            tpi_sto_setStatusForValue(value, 'searching second');
            await new Promise(r => setTimeout(r, 300));

            const fallbackType = type === 1 ? 2 : 1;
            try {
                const fallbackData = await tpi_sto_fetchData(fallbackType, value, sortingCenterId, token);
                if (fallbackData && fallbackData.length > 0) {
                    data = fallbackData;
                    isSuccess = true;
                }
            } catch (_) {}
        }

        completed++;
        if (isSuccess) successCount++;
        updateProgress();

        //! Финальный статус (перетирает 'searching' / 'searching second')
        let status;
        if (!isSuccess || !data || data.length === 0) {
            status = 'no data';
        } else if (data.length > 1) {
            status = 'multiple';
        } else {
            status = 'found';
        }
        tpi_sto_setStatusForValue(value, status);

        return { value, data };
    };

    const allResults = await asyncPool(50, uniqueValues, processValue);

    //! Собираем плоский список, вставляя маркер заглушки вместо пустых результатов
    const allItems = [];
    let groupIdx = 0;
    for (const res of allResults) {
        groupIdx++;
        if (!res.data || res.data.length === 0) {
            allItems.push({
                __noData: true,
                value: res.value,
                __groupIdx: groupIdx,
                __groupSize: 1,
                __groupPos: 0
            });
        } else {
            const size = res.data.length;
            res.data.forEach((item, i) => {
                item.__groupIdx = groupIdx;
                item.__groupSize = size;
                item.__groupPos = i;
                allItems.push(item);
            });
        }
    }

    const encryptedIds = new Set();
    for (const item of allItems) {
        const from = item.destinationNameFrom;
        if (from && typeof from === 'object' && from.encryptedPersonalFullNameId) {
            encryptedIds.add(from.encryptedPersonalFullNameId);
        }
        const to = item.destinationNameTo;
        if (to && typeof to === 'object' && to.encryptedPersonalFullNameId) {
            encryptedIds.add(to.encryptedPersonalFullNameId);
        }
    }

    let resolvedMap = {};
    if (encryptedIds.size > 0) {
        resolvedMap = await tpi_sto_resolvePersonalIds(Array.from(encryptedIds), token);
    }

    for (const item of allItems) {
        const from = item.destinationNameFrom;
        if (from && typeof from === 'object' && from.encryptedPersonalFullNameId) {
            const realName = resolvedMap[from.encryptedPersonalFullNameId];
            item.destinationNameFrom = realName || from.encryptedPersonalFullNameId;
            item._isEncryptedFrom = true;
        } else {
            item._isEncryptedFrom = false;
        }

        const to = item.destinationNameTo;
        if (to && typeof to === 'object' && to.encryptedPersonalFullNameId) {
            const realName = resolvedMap[to.encryptedPersonalFullNameId];
            item.destinationNameTo = realName || to.encryptedPersonalFullNameId;
            item._isEncryptedTo = true;
        } else {
            item._isEncryptedTo = false;
        }
    }
    const hasAnyActions = allItems.some(item =>
        !item.__noData && Array.isArray(item.actions) && item.actions.length > 0
    );

    const actionsThead = document.querySelector('.tpi-sto--table-thead-item-actions');
    if (actionsThead) actionsThead.style.display = hasAnyActions ? '' : 'none';

    const allRows = allItems.map((item) => {
        if (item.__noData) {
            return tpi_sto_buildNoDataRow(item.value, item.__groupIdx);
        }
        return tpi_sto_buildTableRow(item, item.__groupIdx, hasAnyActions, item.__groupSize, item.__groupPos);
    });
    tbody.innerHTML = allRows.join('');
    requestAnimationFrame(tpi_sto_updateStickyOffset);
    //! Пометить пустые столбцы
    tpi_sto_computeEmptyColumns();
    //! Запуск фоновый доп. поиск по родительским ГМ (не блокирует UI)
    tpi_sto_fetchExtraParentData(tbody, sortingCenterId, token);
    tpi_sto_fetchTicketCheckData()

    searchButton.setAttribute('tpi-sto-serach-button-state', 'static');
    searchButton.disabled = false;
    if (pElement) pElement.textContent = 'Найти';
    const oldSpan = pElement?.querySelector('.tpi-sto--start-searching-percent');
    if (oldSpan) oldSpan.remove();
    if (animationId) cancelAnimationFrame(animationId);
}

//! Поиск тикета в предбраке

async function tpi_sto_fetchTicketCheckData() {
    const tbody = document.querySelector('.tpi-sto--table-tbody-wrapper');
    if (!tbody) return;

    const pending = tbody.querySelectorAll('.tpi-sto--sortable-ticket-wrapper[hasTicket="loading"]');

    for (const ticketWrapper of pending) {
        const row = ticketWrapper.closest('tr');
        const scanButton = row?.querySelector('button[tpi-action-type="scan-download"]');

        let hasCreate = false;
        if (scanButton) {
            try {
                hasCreate = await tpi_sto_checkScanLogForTicket(scanButton, row);
            } catch (err) {
                hasCreate = false;
            }
        }

        ticketWrapper.outerHTML = tpi_sto_ticketCheckContainer(hasCreate);
    }
}

async function tpi_sto_checkScanLogForTicket(scanButton, row) {
    const sortableId = tpi_sto_getSortableIdFromTicketRow(scanButton, row);

    const sortingCenterId = tpi_sto_getSortingCenterId(scanButton, row);

    if (!sortableId || !sortingCenterId) {
        return false;
    }

    if (typeof XLSX === 'undefined') {
        return false;
    }

    const apiUrl = `https://logistics.market.yandex.ru/api/sorting-center/${sortingCenterId}/sortable/scanlog?sortableId=${sortableId}`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            return false;
        }

        const arrayBuffer = await response.arrayBuffer();
        const workbook = XLSX.read(new Uint8Array(arrayBuffer), { type: 'array' });
        if (!workbook.SheetNames.length) return false;

        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

        const result = tpi_sto_excelHasCreateOperation(data);
        return result;
    } catch (err) {
        return false;
    }
}

function tpi_sto_getSortableIdFromTicketRow(button, row) {
    if (row) {
        const fromAttr = row.getAttribute('tpi-sto-sortable-id');
        if (fromAttr && /^\d+$/.test(fromAttr)) return fromAttr;

        const fromDataset = row.dataset?.stoSortableId;
        if (fromDataset && /^\d+$/.test(fromDataset)) return fromDataset;

        const linkInRow = row.querySelector('a[href*="/sortables/"]');
        if (linkInRow) {
            const m = (linkInRow.getAttribute('href') || '').match(/\/sortables\/(\d+)/);
            if (m) return m[1];
        }
    }

    const candidates = [
        button?.getAttribute('href'),
        button?.getAttribute('data-href'),
        button?.getAttribute('data-url'),
        button?.getAttribute('data-scan-url'),
        button?.getAttribute('data-scanlog-url'),
        button?.getAttribute('data-sortable-id'),
        button?.dataset?.href,
        button?.dataset?.url,
        button?.dataset?.scanUrl,
        button?.dataset?.scanlogUrl,
        button?.dataset?.sortableId,
    ];
    for (const src of candidates) {
        if (!src) continue;
        let m = src.match(/\/sortables\/(\d+)/);
        if (m) return m[1];
        m = src.match(/[?&]sortableId=(\d+)/);
        if (m) return m[1];
        if (/^\d+$/.test(src)) return src;
    }
    return null;
}

function tpi_sto_excelHasCreateOperation(data) {
    const header = data[0] || [];
    const rows = data.slice(1);

    const operationIndex = header.findIndex(cell =>
        cell?.toString().trim().toLowerCase().includes('операция')
    );
    const resultIndex = header.findIndex(cell =>
        cell?.toString().trim().toLowerCase().includes('результат')
    );

    if (operationIndex === -1 || resultIndex === -1) return false;

    let hasCreate = false;
    let hasSuccess = false;

    for (const row of rows) {
        if (!row) continue;
        const opCell = String(row[operationIndex] ?? '').trim();
        const resCell = String(row[resultIndex] ?? '').trim();
        if (opCell.includes('sc.display.operation.CREATE') || opCell.includes('operation.CREATE') || opCell.includes('CREATE')) {
            hasCreate = true;
        }
        if (/Успех/i.test(resCell) || /Success/i.test(resCell)) {
            hasSuccess = true;
        }
        if (hasCreate && hasSuccess) return true;
    }
    return false;
}