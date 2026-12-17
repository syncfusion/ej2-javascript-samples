this.default = function () {
    var labelsByLanguage = {
        en: ['This Week', 'This Month', 'Last Month', 'Last Year'],
        de: ['Diese Woche', 'Dieser Monat', 'Letzter Monat', 'Letztes Jahr'],
        'fr-CH': ['Cette semaine', 'Ce mois-ci', 'Le mois dernier',  'L\'année dernière'],
        ar: ['هذا الأسبوع', 'هذا الشهر', 'الشهر الماضي', 'السنة الماضية'],
        zh: ['本周', '本月', '上个月', '去年']
    };

    var today = new Date();

    var weekStart = new Date(today);
    weekStart.setDate(today.getDate() - ((today.getDay() + 7) % 7));

    var weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);

    var monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    var monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    var lastMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    var lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);

    var lastYearStart = new Date(today.getFullYear() - 1, 0, 1);
    var lastYearEnd = new Date(today.getFullYear() - 1, 11, 31);

    var daterangepicker = new ej.calendars.DateRangePicker({
        presets: [
            { label: 'This Week', start: new Date(weekStart), end: new Date(weekEnd) },
            { label: 'This Month', start: new Date(monthStart), end: new Date(monthEnd) },
            { label: 'Last Month', start: new Date(lastMonthStart), end: new Date(lastMonthEnd) },
            { label: 'Last Year', start: new Date(lastYearStart), end: new Date(lastYearEnd) }
        ]
    });
    daterangepicker.appendTo('#daterangepicker');

    function updatePresetLabels(languageCode) {
        var newLabels = labelsByLanguage[languageCode] ; 
        for (var index = 0; index < daterangepicker.presets.length; index++) {
            daterangepicker.presets[index].label = newLabels[index]; 
        }
        daterangepicker.refresh();
    }

    var cultureElement = document.getElementById("sb-setting-culture_hidden") || null ;
    if (cultureElement) {
	    cultureElement.addEventListener('change', function(event) {
	        var selectedLanguage = event.target.value;
	        updatePresetLabels(selectedLanguage);
	    });
	}
};
