export  const  dateFormat = async (date) => {
    date = new Date(date)
    console.log(date.toLocaleString("es-ES"))
    // console.log(date.toLocaleDateString("es-ES") + " " + date.toLocaleTimeString("es-ES"))
    const day = date.getDate();
    const month = date.toLocaleString("es-ES", { month: "long" });
    const year = date.getFullYear();
    const time = date.toLocaleTimeString("es-ES");
    return `Creado el dia ${day} de ${month} del ${year} a las ${time}`;

};

export const timeFormat = (date) => {
    date = new Date(date);
    return date.getHours() + ':' + date.getMinutes();
}

export const dateTimeFormat = (date) => {
    date = new Date(date);
    return dateFormat(date) + ' ' + timeFormat(date);
}