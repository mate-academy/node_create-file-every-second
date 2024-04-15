/* eslint-disable no-console */
'use strict';

const fs = require('fs/promises');

const formatTime = (num) => {
  return num < 10 ? '0' + num : num;
};

const generateFileData = () => {
  const date = new Date();
  const hours = formatTime(date.getHours());
  const minutes = formatTime(date.getMinutes());
  const seconds = formatTime(date.getSeconds());

  return {
    name: `app-${hours}_${minutes}_${seconds}.log`,
    content: date.getTime().toString(),
  };
};

const createFile = async() => {
  const { name, content } = generateFileData();

  try {
    await fs.writeFile(name, content);
    console.log(content, ' - ', name);
  } catch (_) {
    console.log(`Failed to create a file ${name}`);
  }
};

setInterval(createFile, 1000);
