const convertArrayOfObjectsToCSV = (array) => {
  let result;

  const columnDelimiter = ',';
  const lineDelimiter = '\n';
  const keys = Object.keys(array[0]);

  result = '';
  result += keys.join(columnDelimiter);
  result += lineDelimiter;

  array.forEach(item => {
    let ctr = 0;
    keys.forEach(key => {
      if (ctr > 0) result += columnDelimiter;

      result += item[key];
      // eslint-disable-next-line no-plusplus
      ctr++;
    });
    result += lineDelimiter;
  });

  return result;
}

const getTimeStamp = () => {
  var d = new Date();
  const timeStamp = d.getFullYear() + "" +
    ("00" + (d.getMonth() + 1)).slice(-2) + "" +
    ("00" + d.getDate()).slice(-2) + "_" +
    // ("00" + d.getHours()).slice(-2) + "_" +
    Math.floor(Date.now() / 10000000)
  return timeStamp;
}

const getTime = (strDate) => {
  var d = new Date(strDate);
  const time = ("00" + d.getHours()).slice(-2) + ":" + ("00" + d.getMinutes()).slice(-2)
  return time;
}

const getYmd = (dt) => {
  var d = new Date(dt);
  const timeStamp = d.getFullYear() + "-" +
    ("00" + (d.getMonth() + 1)).slice(-2) + "-" +
    ("00" + d.getDate()).slice(-2)
  return timeStamp;
}

const getStringToDate = (strDate) => {
  let sDate = new Date();
  sDate.setHours('12');
  sDate.setMinutes('00');
  sDate.setSeconds('00');
  if (!strDate) return sDate;
  let arrSTime = strDate.split(' ');
  let sDt = arrSTime[0];
  let sTm = arrSTime[1];

  let arrSdt = sDt.split('-');
  sDate.setFullYear(arrSdt[0])
  sDate.setMonth(arrSdt[1])
  sDate.setDate(arrSdt[2])

  let arrStm = sTm.split(':');
  sDate.setHours(arrStm[0]);
  sDate.setMinutes(arrStm[1]);
  sDate.setSeconds('00');

  return sDate;
}

const getDateToString = (dt) => {
  let dStart = new Date(dt);
  let strDate = dStart.getFullYear() + '-'
    + ('0' + (dStart.getMonth() + 1)).slice(-2) + '-'
    + ('0' + dStart.getDate()).slice(-2) + ' '
    + ('0' + (dStart.getHours())).slice(-2) + ':'
    + ('0' + (dStart.getMinutes())).slice(-2) + ':'
    + ('0' + (dStart.getSeconds())).slice(-2);
  return strDate
}

export { convertArrayOfObjectsToCSV, getTimeStamp, getTime, getYmd, getStringToDate, getDateToString }
