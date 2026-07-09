import { extend, localize } from 'vee-validate'
import { required, alpha } from 'vee-validate/dist/rules'

extend('required', {
    computesRequired: true,
    ...required,
    message: (_, values) => '_RequiredValidate'
})

extend('selected', {
    computesRequired: true,
    validate(value, args) {
        return value != null
    },
    message: (_, values) => '_RequiredValidate'
})

extend('maxLength', {
    computesRequired: true,
    validate(value, [max], args) {
        return (value ? value.length : 0) <= max
    },
    message: (_, values) => `_Max${values[0]}Validate`
})

extend('localeFormat', {
    computesRequired: true,
    validate(value, [pattern], args) {
        var re = new RegExp('^[a-z]{2}(-[A-Z]{2})*$')
        return re.test(value);
    },
    message: (_, values) => '_InvalidFormat'
})

extend('currencyFormat', {
    computesRequired: true,
    validate(value, [pattern], args) {
        var re = new RegExp('^([A-Z]{3})*$')
        return re.test(value);
    },
    message: (_, values) => '_InvalidFormat'
})

extend('countryFormat', {
    computesRequired: true,
    validate(value, [pattern], args) {
        var re = new RegExp('^([A-Z]{2})*$')
        return re.test(value);
    },
    message: (_, values) => '_InvalidFormat'
})

extend('numberFormat', {
    computesRequired: true,
    validate(value, [pattern], args) {
        var re = new RegExp('^([0-9])*$')
        return re.test(value);
    },
    message: (_, values) => '_InvalidFormat'
})

extend('decimalFormat', {
    computesRequired: true,
    validate(value, [pattern], args) {
        var pattern = /^\d*\.?\d*$/
        var re = new RegExp(pattern)
        return re.test(value);
    },
    message: (_, values) => '_InvalidFormat'
})


extend('name', {
    computesRequired: true,
    validate(value, [pattern], args) {
        var pattern = /^[a-zA-Z]+(([',. -][a-zA-Z ])?[a-zA-Z]*)*$/
        var re = new RegExp(pattern)
        return re.test(value);
    },
    message: (_, values) => '_InvalidFormat'
})

extend('username', {
    computesRequired: true,
    validate(value, [pattern], args) {
        var pattern = /^[a-z0-9_-]{8,30}$/
        var re = new RegExp(pattern)
        return re.test(value);
    },
    message: (_, values) => '_InvalidFormat'
})

extend('email', {
    computesRequired: true,
    validate(value, [pattern], args) {
        var pattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        var re = new RegExp(pattern)
        return re.test(value);
    },
    message: (_, values) => '_InvalidFormat'
})

extend('phone', {
    computesRequired: true,
    validate(value, [pattern], args) {
        var pattern = /^(([\+]{1}[0-9]{1,3}[\ ]{1}[0-9]{1,2}[\ ]{1}[0-9]{4}[\ ]{1}[0-9]{4})|([0]{1}[0-9]{1}[\ ]{1}[0-9]{4}[\ ]{1}[0-9]{4})|([0]{1}[0-9]{1}[\-]{1}[0-9]{4}[\-]{1}[0-9]{4})|([\(]{1}[0]{1}[0-9]{1}[\)]{1}[\ ]{1}[0-9]{4}([\ ]|[\-]){1}[0-9]{4})|([0-9]{4}([\ ]|[\-])?[0-9]{4})|([0]{1}[0-9]{3}[\ ]{1}[0-9]{3}[\ ]{1}[0-9]{3})|([0]{1}[0-9]{9})|([\(]{1}[0-9]{3}[\)]{1}[\ ]{1}[0-9]{3}[\-]{1}[0-9]{4})|([0-9]{3}([\/]|[\-]){1}[0-9]{3}[\-]{1}[0-9]{4})|([1]{1}[\-]?[0-9]{3}([\/]|[\-]){1}[0-9]{3}[\-]{1}[0-9]{4})|([1]{1}[0-9]{9}[0-9]?)|([0-9]{3}[\.]{1}[0-9]{3}[\.]{1}[0-9]{4})|([\(]{1}[0-9]{3}[\)]{1}[0-9]{3}([\.]|[\-]){1}[0-9]{4}(([\ ]?(x|ext|extension)?)([\ ]?[0-9]{3,4}))?)|([1]{1}[\(]{1}[0-9]{3}[\)]{1}[0-9]{3}([\-]){1}[0-9]{4})|([\+]{1}[1]{1}[\ ]{1}[0-9]{3}[\.]{1}[0-9]{3}[\-]{1}[0-9]{4})|([\+]{1}[1]{1}[\ ]?[\(]{1}[0-9]{3}[\)]{1}[0-9]{3}[\-]{1}[0-9]{4}))$|^$|^\s$/
        var re = new RegExp(pattern)
        return re.test(value);
    },
    message: (_, values) => '_InvalidFormat'
})

extend('password', {
    computesRequired: true,
    validate(value, [pattern], args) {
        var pattern = /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])([a-zA-Z0-9]{8,})$/
        var re = new RegExp(pattern)
        return re.test(value);
    },
    message: (_, values) => '_PasswordFormat'
})

extend('match', {
    params: ['target'],
    validate(value, { target }) {
        return value === target;
    },
    message: (_, values) => '_MatchPassword'
})

extend('moreThanZero', {
    computesRequired: true,
    validate(value, args) {
        return value > 0
    },
    message: (_, values) => `_MoreThanZero`
})

extend('image', {
    validate(value, args) {
        if (value.type === 'image/jpeg' || value.type === 'image/jpg' || value.type === 'image/png' || value.type === 'image/webp')
            return true
        return false
    },
    message: (_, values) => '_InvalidImage'
})

extend('limitSizeImage', {
    validate(value, args) {
        if (value.size < Math.pow(1024, 2) * 2 + 1)
            return true
    },
    message: (_, values) => '_InvalidSizeImage2MB'
})

extend('timeFormat', {
    validate(value, args) {
        return (value ? value.length : 0) == 5
    },
    message: (_, values) => '_InvalidTimeFormat'
})

export default {
    install(Vue, options) {
        const app = {
            setLocale(lang) {
                //localize(lang)
            }
        }

        Vue.prototype.$validator = app
    },
}