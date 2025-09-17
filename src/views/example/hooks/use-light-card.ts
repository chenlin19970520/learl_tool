import { onMounted, onUnmounted, ref } from "vue";
export const useLightCard = () => {
    // 是否显示
    const isShowLight = ref(false);
    // 卡片节点
    const cardRef = ref<HTMLDivElement | null>(null)
    // 设置卡片溢出显示状态
    let cardOverflow = '';
    // 获取卡片中的光节点
    const cardLightRef = ref<HTMLDivElement | null>(null);

    // 设置卡片隐藏
    const setOverFlowHidden = () => {
        const cardDom = cardRef.value;
        if(cardDom){
            cardOverflow = cardDom.style.overflow;
            cardDom.style.overflow = 'hidden';
        }
    }
    // 设置卡片溢出不隐藏
    const setOverFlowShow = () => {
        const cardDom = cardRef.value;
        if(cardDom){
            cardDom.style.overflow = cardOverflow;
        }
    }

    // 监听鼠标移入事件
    const onMouseEnter = () => {
        setOverFlowHidden();
        isShowLight.value = true;
    }
    // 监听鼠标移出事件
    const onMouseLeave = () => {
        setOverFlowShow();
        isShowLight.value = false;
    }
    // 监听鼠标移动事件
    const onMouseMove = (e:MouseEvent) => {
        // 获取鼠标的坐标
        const { clientX, clientY } = e;
        const cardDom = cardRef.value;
        const lightDom = cardLightRef.value;
        // 更新光的位置
        if(cardDom && lightDom){
           // 获取卡片相对于窗口的坐标
           const { top,left} = cardDom.getBoundingClientRect();
           // 获取光的宽高
           const { width,height } = lightDom.getBoundingClientRect();
           // 更新光的位置
           lightDom.style.left = `${clientX - left - width / 2}px`;
           lightDom.style.top = `${clientY - top - height / 2}px`;

           // 设置动画效果
           const maxXRotation = 20;// x轴旋转角度
           const maxYRotation = 20;// y轴旋转角度
           
           const rangeX = 200/2;//x轴的旋转范围
           const rangeY = 200/2;//y轴的旋转范围

           const rotateX = (clientX - left - rangeY)/rangeY * maxXRotation;// 通过鼠标在Y轴上的位置计算绕x轴的旋转角度。
           const rotateY = (clientY - top - rangeX)/rangeX * maxYRotation; // 通过鼠标在X轴上的位置计算绕y轴的旋转角度。
           console.log(rotateX,rotateY)

           cardDom.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;// 设置3D透视
        }
    }

    onMounted(()=>{
        // 添加鼠标监听事件
        cardRef.value?.addEventListener('mouseenter',onMouseEnter);
        cardRef.value?.addEventListener('mouseleave',onMouseLeave);
        cardRef.value?.addEventListener('mousemove',onMouseMove);
    })
    onUnmounted(()=>{
        // 卸载鼠标监听事件
        cardRef.value?.removeEventListener('mouseenter',onMouseEnter);
        cardRef.value?.removeEventListener('mouseleave',onMouseLeave);
        cardRef.value?.removeEventListener('mousemove',onMouseMove);
    })
    return {
        isShowLight,
        cardRef,
        cardLightRef
    }
}