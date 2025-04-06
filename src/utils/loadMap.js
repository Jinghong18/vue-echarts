// 异步加载百度地图的方法
function loadMap(key) {
    return new Promise((resolve, reject) => {
        if (typeof BMap !== 'undefined') {
            resolve(BMap);
        }
        window.onBMapCallback = () => {
            resolve(BMap);
        };
        let script = document.createElement('script');
        script.src = 'https://api.map.baidu.com/api?v=2.0&ak=' + key + '&callback=onBMapCallback';
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

export default loadMap;