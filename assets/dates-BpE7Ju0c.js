function r(e,t,n){if(![e,t,n].every(Number.isInteger)||e<1900||e>2100)return!1;const i=new Date(Date.UTC(e,t-1,n));return i.getUTCMonth()===t-1&&i.getUTCDate()===n}export{r as i};
