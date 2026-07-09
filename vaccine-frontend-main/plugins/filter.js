import Vue from 'vue'

import moment from 'moment'
import numeral from 'numeral'
import * as dayjs from 'dayjs'

Vue.filter('date', function (value, format) {
    if (value) {
        if (Number.isInteger(value)) {
            return moment.unix(value).format(format)
        }
        else {
            return moment(String(value)).format(format)
        }
    }
})

Vue.filter('toNumber', function (value) {
    if (value) {
        return parseInt(value)
    }
})

Vue.filter('toFloat', function (value) {
    if (value) {
        return parseFloat(value)
    }
})

Vue.filter('number', function (value, format) {
    if (value) {
        if (Number(value) === value && value % 1 === 0 || Number(value) === value && value % 1 !== 0)
            return numeral(value).format(format)
        else
            return value
    } else {
        return value
    }
})

Vue.filter('uppercase', function (value) {
    if (value) {
        return value.toString().toUpperCase()
    }
})

Vue.filter('diff', function (value) {
    if (value) {
        var end = moment()
        var start = moment(value)

        var m = end.diff(start, 'minutes')
        if (m >= 525600) {
            return end.diff(start, 'years') + 'y'
        } else if (m >= 10080) {
            return end.diff(start, 'weeks') + 'w'
        } else if (m >= 1440) {
            return end.diff(start, 'days') + 'd'
        } else if (m >= 60) {
            return end.diff(start, 'hours') + 'h'
        } else {
            return end.diff(start, 'minutes') + 'm'
        }
    }
})

Vue.filter('unixdatetimetostring', function (value) {
    if (value) {
        return dayjs.unix(value).format('DD/MM/YYYY HH:mm')
    }
})

Vue.filter('unixdatetostring', function (value) {
    if (value) {
        return dayjs.unix(value).format('DD/MM/YYYY')
    }
})

Vue.filter('unixdatemonthtostring', function (value) {
    if (value) {
        return dayjs.unix(value).format('MMM.D, YYYY')
    }
})

Vue.filter('ordertype', function (value) {
    switch (value) {
        case 'PR':
            return "ใบขอซื้อ"
        case 'PO':
            return "ใบสั่งซื้อ"
        case 'INV':
            return "ใบส่งของ"
        case 'DVR':
            return "ใบจัดส่ง"
        default:
            return "ไม่ระบุ"
    }
})

Vue.filter('transactiontype', function (value) {
    switch (value) {
        case 'DEP':
            return "ฝาก"
        case 'WTD':
            return "ถอน"
    }
})