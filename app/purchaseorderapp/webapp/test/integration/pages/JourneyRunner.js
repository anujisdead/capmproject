sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"purchaseorderapp/test/integration/pages/ProductSrvList",
	"purchaseorderapp/test/integration/pages/ProductSrvObjectPage"
], function (JourneyRunner, ProductSrvList, ProductSrvObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('purchaseorderapp') + '/test/flp.html#app-preview',
        pages: {
			onTheProductSrvList: ProductSrvList,
			onTheProductSrvObjectPage: ProductSrvObjectPage
        },
        async: true
    });

    return runner;
});

