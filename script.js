async function resolvePinterestLink(url) {
  try {
    const response = await fetch(url, { redirect: "follow" });
    return response.url; 
  } catch {
    return url;
  }
}

document.getElementById("getData").addEventListener("click", async () => {
  let url = document.getElementById("link").value;
  const resultBox = document.getElementById("result");

  resultBox.innerHTML = "Processing...";

  // Jika link pendek, ubah dulu
  if (url.includes("pin.it/")) {
    url = await resolvePinterestLink(url);
  }

  if (!url.includes("pinterest.com/pin")) {
    resultBox.innerHTML = "<p style='color:red;'>Link tidak valid!</p>";
    return;
  }

  try {
    const api = `https://pinterestvideodownloader.com/api/?url=${encodeURIComponent(url)}`;
    const res = await fetch(api);
    const data = await res.json();

    if (!data || !data.media || !data.media.url) {
      resultBox.innerHTML = "<p style='color:red;'>Gagal mengambil data!</p>";
      return;
    }

    const mediaUrl = data.media.url;
    const isVideo = mediaUrl.includes(".mp4");

    resultBox.innerHTML = `
      ${isVideo 
        ? `<video src="${mediaUrl}" controls width="100%"></video>` 
        : `<img src="${mediaUrl}" style="width:100%; border-radius:10px;">`
      }
      <br><br>
      <a href="${mediaUrl}" download style="
        display: block;
        background: red;
        color: white;
        padding: 10px;
        text-align:center;
        border-radius:10px;
        text-decoration:none;
      ">Download</a>
    `;

  } catch {
    resultBox.innerHTML = "<p style='color:red;'>Terjadi kesalahan saat mengambil data!</p>";
  }
});