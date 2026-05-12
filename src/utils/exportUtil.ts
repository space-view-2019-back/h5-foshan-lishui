export default {
  exportExcel(data, res) {
    if (!data) {
      // 如果没有data数据就不进行操作
      return
    }
    // 获取headers中的filename文件名
    let tempName = res.headers['file-name']
    tempName = decodeURI(tempName)
    const blob = new Blob([data], { type: 'application/vnd.ms-excel' }) // 转换成二进制对象
    if ('download' in document.createElement('a')) {
      // 不是IE浏览器
      const url = window.URL.createObjectURL(blob) // 二进制对象转换成url地址
      const link = document.createElement('a')
      link.style.display = 'none'
      link.href = url
      link.setAttribute('download', tempName)
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link) // 下载完成移除元素
      window.URL.revokeObjectURL(url) // 释放掉blob对象
    } else {
      window.navigator.msSaveBlob(blob, tempName)
    }
  },
}
