import moment from "moment";

export const parseJson = (jsondata) => {
    return JSON.parse(jsondata);
}
export const stringifyJson = (jsondata) => {
    return JSON.stringify(jsondata);
}
export const reloadWindow = () => {
    return window.location.reload();
}
export const reloadWindowToPath = (pathtoload) => {
    return window.location.href = pathtoload;
}

export const setCookie = (name, storevalue) => {
    document.cookie = name + "=" + storevalue + "; path=/";;
}
export const setCookieWithExpiry = (name, storevalue, expirydays) => {
    const d = new Date();
    d.setTime(d.getTime() + (expirydays * 24 * 60 * 60 * 1000));
    let expires = "expires=" + d.toUTCString();
    document.cookie = name + "=" + storevalue + ";" + expires + ";path=/";
}
export const getCookie = (name) => {
    let get_name = name + "=";
    let ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(get_name) == 0) {
            return c.substring(get_name.length, c.length);
        }
    }
    
    return "";
}
export const removeCookie = (name) => {
    document.cookie = name + "=";
}
export const deleteAllCookies = () => {
    var cookies = document.cookie.split(";");
    for (var i = 0; i < cookies.length; i++) {
        var cookie = cookies[i];
        var eqPos = cookie.indexOf("=");
        var name = eqPos > -1 ? cookie.substring(0, eqPos) : cookie;
        document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
    }
}
export const storageSetItem = (key, value) => {
    return window.localStorage.setItem(key, JSON.stringify(value));
}
export const storageGetItem = (key) => {
    return JSON.parse(window.localStorage.getItem(key));
}
export const storageRemoveItem = (key) => {
    return window.sessionStorage.removeItem(key);
}
export const storageRemoveAll = () => {
    return window.sessionStorage.clear();
}
export const sessionStorageSetItem = (key, value) => {
    return window.sessionStorage.setItem(key, JSON.stringify(value));
}
export const sessionStorageGetItem = (key) => {
    return JSON.parse(window.sessionStorage.getItem(key));
}
export const sessionStorageRemoveItem = (key) => {
    return window.sessionStorage.removeItem(key);
}
export const sessionStorageRemoveAll = () => {
    return window.sessionStorage.clear();
}
export const currencyFormatter = (amount, code) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: code }).format(amount);
}
export const showTimeZoneDate = (date) => {
    if (date === "" || date === undefined || date === null || date === "-") { return ""; }
    var date = moment(date);
    return moment.utc(date).local().format("DD-MM-YYYY h:mm a");
}
export const showZoneDate = (date) => {
    if (date === "" || date === undefined || date === null || date === "-") { return ""; }
    var date = moment(date);
    return moment.utc(date).local().format("DD-MM-YYYY");
}
export const getFromToDate = (date) => {
    if (date === "" || date === undefined || date === null || date === "-") { return ""; }
    var date = moment(date);
    return moment.utc(date).local().format("YYYY-MM-DD");
}
export const showZoneTime = (time) => {
    if (time === "" || time === undefined || time === null || time === "-") { return ""; }
    var time = moment(time);
    return moment.utc(time).local().format("h:mm a");
}
export const textCapitalize = (data) => {
    if (data !== undefined && data !== null && data !== "") {
        return data.charAt(0).toUpperCase() + data.slice(1);
    } else {
        return data;
    }
}

export const formatDate = (date) => {
    const convertedDate = new Date(date);
    return `${convertedDate?.getDate() < 10 ? "0" + convertedDate?.getDate() : convertedDate?.getDate()}-${convertedDate?.getMonth() < 10 ? "0" + (convertedDate?.getMonth() + 1) : (convertedDate?.getMonth() + 1)}-${convertedDate?.getFullYear()}`
}

export const textCapital = (value) => {
    const stringData = String(value)?.split(" ")
    const data = stringData?.map((value) => {
        if (value !== "" && value !== " " && value !== undefined) {
            return `${value[0]?.toUpperCase()}${value.slice(1, (value.length))?.toLowerCase()}`
        }
    })
    return data?.join(" ")
}
export const hourBetweenDate = (date1, date2) => {
    const hours = ((new Date(date2)).valueOf() - (new Date(date1)).valueOf()) / 1000 / 60 / 60
    if (hours > 0) {
        return { status: true, hours: Math.ceil(hours) }
    } else {
        return { status: false }
    }
}