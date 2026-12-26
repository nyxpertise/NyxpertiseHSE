import fs from 'node:fs';
const legacy = JSON.parse(
  fs.readFileSync('.playwright/editorial-sources/legacy.json'),
);
for (const id of [5080, 5785, 3904, 6003]) {
  const item = legacy.records.find(
    (item) => item.url === `https://nyxpertisehse.com/?page_id=${id}`,
  );
  console.log(id, item.text.slice(1800, 8000));
}
for (const id of [5918, 5921, 5824, 5693]) {
  const item = legacy.records.find(
    (item) => item.url === `https://nyxpertisehse.com/?p=${id}`,
  );
  console.log(
    JSON.stringify({
      id,
      title: item?.title,
      dates: item?.body?.match(/datetime="[^"]+/g),
      headings: item?.headings?.slice(0, 6),
    }),
  );
}
