import { getRandomIntFromTo } from "@utils/generateRandomNumber"

export function datePlusDaysStr(dateStr, plusDays) {
    const dt1 = new Date(dateStr);
    dt1.setDate(dt1.getDate() + plusDays);
    return dateToStdStr(dt1);
}
export function dateToStdStr(dateObjOrStr) {
    const dateobj = new Date(dateObjOrStr);
    var month = (dateobj.getMonth() + 1).toString().padStart(2, "0");
    var day = dateobj.getDate().toString().padStart(2, "0");
    var year = dateobj.getFullYear();
    let str = `${year}-${month}-${day}`;
    return str;
}

export function getRandomDate(dateBase, intFromToday1, intFromToday2) {
    let dateobj = new Date();
    let dateOffset = getRandomIntFromTo(intFromToday1, intFromToday2);
    dateobj.setDate(dateBase.getDate() + dateOffset);
    var month = (dateobj.getMonth() + 1).toString().padStart(2, "0");
    var day = dateobj.getDate().toString().padStart(2, "0");
    var year = dateobj.getFullYear();
    let str = `${year}-${month}-${day}`;
    return str;
}

export function getTodayDateString() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0"); 
    const dd = String(today.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
};