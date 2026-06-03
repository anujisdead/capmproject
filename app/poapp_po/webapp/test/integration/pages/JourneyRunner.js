sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"poapppo/poapppo/test/integration/pages/PurchaseOrderSrvList",
	"poapppo/poapppo/test/integration/pages/PurchaseOrderSrvObjectPage"
], function (JourneyRunner, PurchaseOrderSrvList, PurchaseOrderSrvObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('poapppo/poapppo') + '/test/flp.html#app-preview',
        pages: {
			onThePurchaseOrderSrvList: PurchaseOrderSrvList,
			onThePurchaseOrderSrvObjectPage: PurchaseOrderSrvObjectPage
        },
        async: true
    });

    return runner;
});

