sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"sapcefarers/test/integration/pages/SAPcefarersList",
	"sapcefarers/test/integration/pages/SAPcefarersObjectPage"
], function (JourneyRunner, SAPcefarersList, SAPcefarersObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('sapcefarers') + '/test/flp.html#app-preview',
        pages: {
			onTheSAPcefarersList: SAPcefarersList,
			onTheSAPcefarersObjectPage: SAPcefarersObjectPage
        },
        async: true
    });

    return runner;
});

