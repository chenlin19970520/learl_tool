
// 粒子
class particle {
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
    x: number;
    y: number;
    color: string;
    vx: number;
    vy: number;
    age: number;
    constructor(x: number, y: number, color: string, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.x = x;
        this.y = y;
        this.color = color;
        this.vx = (0.5 - Math.random()) * 100;
        this.vy = (0.5 - Math.random()) * 100;
        this.age = Math.random() * 100 | 0;
    }
    draw() {
        this.ctx.globalAlpha = 1;
        this.ctx.beginPath();
        this.ctx.fillStyle = this.color;
        this.ctx.arc(this.x, this.y, 1, 0, Math.PI * 2);
        this.ctx.fill();
    }
    update() {
        this.x += this.vx / 20;
        this.y += this.vy / 20;
        this.vy++;
        this.age--;
    }
}
// 烟花
class firework {
    // 添加类属性类型声明
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
    particleArray: particle[];
    config: { particleNumber: number };
    x: number;
    y: number;
    vel: number;
    color: string;

    constructor(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, config: { particleNumber: number }) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.config = config;
        this.particleArray = [];
        this.initPosition(canvas);
    }

    initPosition(canvas: HTMLCanvasElement): void {
        this.x = Math.random() * canvas.width || 0;
        this.y = canvas.height;
        this.vel = -(Math.random() * Math.sqrt(canvas.height) / 3 + Math.sqrt(4 * canvas.height) / 2) / 5;
        this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
    }

    initParticle(): particle[] {
        const particles: particle[] = [];
        for (let i = 0; i < this.config.particleNumber; i++) {
            particles.push(new particle(this.x, this.y, this.color, this.canvas, this.ctx));
        }
        return particles;
    }

    updateArc(): void {
        this.y += this.vel;
        this.vel += 0.04;
        if (this.vel > 0) {
            this.particleArray = this.initParticle();
            this.initPosition(this.canvas);
        }
    }
    drawArc(): void {
        this.ctx.globalAlpha = 1;
        this.ctx.beginPath();
        this.ctx.fillStyle = this.color;
        this.ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.closePath();
    }
    drawParticle(): void {
        for (let i = 0; i < this.particleArray.length; i++) {
            const particle = this.particleArray[i];
            particle.update();
            particle.draw();
            if (particle.age < 0) {
                this.particleArray.splice(i, 1);
            }
        }
    }
}

export const useFireWorks = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, config: {
    particleNumber: number
    fireworkNumber: number
}) => {
    const fireworkArray: firework[] = [];
    for (let i = 0; i < config.fireworkNumber; i++) {
        fireworkArray.push(new firework(canvas, ctx, { particleNumber: config.particleNumber }));
    }
    const update = () => {
        ctx.globalAlpha = 0.05;
        ctx.fillStyle = 'black';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < fireworkArray.length; i++) {
            const firework = fireworkArray[i];
            firework.updateArc();
            firework.drawArc();
            firework.drawParticle();
        }

        requestAnimationFrame(update);
    }

    const setResize = (firePage: HTMLElement) => {
        canvas.width = firePage.offsetWidth;
        canvas.height = firePage.offsetHeight;
        console.log(canvas?.width, 'width')
    }
    const resize = (firePage: HTMLElement) => {
        window.addEventListener('resize', () => {
            setResize(firePage)
        });
    }
    return {
        update,
        resize
    }
}