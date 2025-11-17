sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"serverless/fiori/orderitems/test/integration/pages/orderHeaderList",
	"serverless/fiori/orderitems/test/integration/pages/orderHeaderObjectPage",
	"serverless/fiori/orderitems/test/integration/pages/orderItemsObjectPage"
], function (JourneyRunner, orderHeaderList, orderHeaderObjectPage, orderItemsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('serverless/fiori/orderitems') + '/test/flp.html#app-preview',
        pages: {
			onTheorderHeaderList: orderHeaderList,
			onTheorderHeaderObjectPage: orderHeaderObjectPage,
			onTheorderItemsObjectPage: orderItemsObjectPage
        },
        async: true
    });

    return runner;
});

