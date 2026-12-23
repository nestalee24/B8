// Made with MetalForge — https://metalforge.xyz (free edition). Please keep this credit, or link back to MetalForge from your site.
export class Air {
    nx = 0;
    ny = 0;
    cs = 16;
    ox = 0;
    oy = 0;
    u = new Float32Array(0);
    v = new Float32Array(0);
    T = new Float32Array(0);
    kind = new Uint8Array(0);
    wu = new Float32Array(0);
    wv = new Float32Array(0);
    u0 = new Float32Array(0);
    v0 = new Float32Array(0);
    T0 = new Float32Array(0);
    p = new Float32Array(0);
    dv = new Float32Array(0);
    w = new Float32Array(0);
    peak = 0;
    resize(ox, oy, width, height, cs) {
        const nx = Math.max(2, Math.ceil(width / cs)), ny = Math.max(2, Math.ceil(height / cs));
        this.ox = ox;
        this.oy = oy;
        this.cs = cs;
        if (nx === this.nx && ny === this.ny)
            return;
        this.nx = nx;
        this.ny = ny;
        const n = nx * ny;
        for (const k of ['u', 'v', 'T', 'wu', 'wv', 'u0', 'v0', 'T0', 'p', 'dv', 'w'])
            this[k] = new Float32Array(n);
        this.kind = new Uint8Array(n);
    }
    gx(x) {
        return (x - this.ox) / this.cs - 0.5;
    }
    gy(y) {
        return (y - this.oy) / this.cs - 0.5;
    }
    cellCx(i) {
        return this.ox + (i + 0.5) * this.cs;
    }
    cellCy(j) {
        return this.oy + (j + 0.5) * this.cs;
    }
    mark(x0, y0, x1, y1, kind, vu = 0, vv = 0) {
        const i0 = Math.max(0, Math.floor((x0 - this.ox) / this.cs)), i1 = Math.min(this.nx - 1, Math.floor((x1 - this.ox) / this.cs));
        const j0 = Math.max(0, Math.floor((y0 - this.oy) / this.cs)), j1 = Math.min(this.ny - 1, Math.floor((y1 - this.oy) / this.cs));
        for (let j = j0; j <= j1; j++)
            for (let i = i0; i <= i1; i++) {
                const c = j * this.nx + i;
                this.kind[c] = kind;
                this.wu[c] = vu;
                this.wv[c] = vv;
            }
    }
    sample(x, y, o) {
        const { nx, ny } = this;
        let fx = this.gx(x), fy = this.gy(y);
        fx = fx < 0 ? 0 : fx > nx - 1.001 ? nx - 1.001 : fx;
        fy = fy < 0 ? 0 : fy > ny - 1.001 ? ny - 1.001 : fy;
        const i = fx | 0, j = fy | 0, a = fx - i, b = fy - j;
        const c = j * nx + i;
        const k00 = (1 - a) * (1 - b), k10 = a * (1 - b), k01 = (1 - a) * b, k11 = a * b;
        o.u = this.u[c] * k00 + this.u[c + 1] * k10 + this.u[c + nx] * k01 + this.u[c + nx + 1] * k11;
        o.v = this.v[c] * k00 + this.v[c + 1] * k10 + this.v[c + nx] * k01 + this.v[c + nx + 1] * k11;
        o.T = this.T[c] * k00 + this.T[c + 1] * k10 + this.T[c + nx] * k01 + this.T[c + nx + 1] * k11;
        return o;
    }
    advect(dt) {
        const { nx, ny, u, v, T, u0, v0, T0, kind, cs } = this;
        u0.set(u);
        v0.set(v);
        T0.set(T);
        const k = dt / cs;
        for (let j = 0; j < ny; j++)
            for (let i = 0; i < nx; i++) {
                const c = j * nx + i;
                if (kind[c] === 1 || kind[c] === 3)
                    continue;
                let x = i - u0[c] * k, y = j - v0[c] * k;
                x = x < 0 ? 0 : x > nx - 1.001 ? nx - 1.001 : x;
                y = y < 0 ? 0 : y > ny - 1.001 ? ny - 1.001 : y;
                const i0 = x | 0, j0 = y | 0, a = x - i0, b = y - j0;
                const d = j0 * nx + i0;
                const k00 = (1 - a) * (1 - b), k10 = a * (1 - b), k01 = (1 - a) * b, k11 = a * b;
                u[c] = u0[d] * k00 + u0[d + 1] * k10 + u0[d + nx] * k01 + u0[d + nx + 1] * k11;
                v[c] = v0[d] * k00 + v0[d + 1] * k10 + v0[d + nx] * k01 + v0[d + nx + 1] * k11;
                T[c] = T0[d] * k00 + T0[d + 1] * k10 + T0[d + nx] * k01 + T0[d + nx + 1] * k11;
            }
    }
    settle(dt, o) {
        const { nx, ny, u, v, T, kind, wu, wv, p, dv, w } = this;
        const n = nx * ny;
        const damp = Math.exp(-o.damp * dt), cool = Math.exp(-o.cool * dt);
        for (let c = 0; c < n; c++) {
            if (kind[c] === 1 || kind[c] === 3)
                continue;
            v[c] -= o.buoy * T[c] * dt;
            const f = damp / (1 + o.drag * (Math.abs(u[c]) + Math.abs(v[c])) * dt);
            u[c] *= f;
            v[c] *= f;
            T[c] *= cool;
        }
        if (o.curl > 0) {
            for (let j = 1; j < ny - 1; j++)
                for (let i = 1; i < nx - 1; i++) {
                    const c = j * nx + i;
                    w[c] = 0.5 * (v[c + 1] - v[c - 1] - u[c + nx] + u[c - nx]);
                }
            for (let j = 2; j < ny - 2; j++)
                for (let i = 2; i < nx - 2; i++) {
                    const c = j * nx + i;
                    if (kind[c] !== 0)
                        continue;
                    const gxw = 0.5 * (Math.abs(w[c + 1]) - Math.abs(w[c - 1])), gyw = 0.5 * (Math.abs(w[c + nx]) - Math.abs(w[c - nx]));
                    const l = Math.hypot(gxw, gyw) + 1e-5;
                    u[c] += o.curl * (gyw / l) * w[c] * dt;
                    v[c] -= o.curl * (gxw / l) * w[c] * dt;
                }
        }
        for (let c = 0; c < n; c++)
            if (kind[c] === 1 || kind[c] === 3) {
                u[c] = wu[c];
                v[c] = wv[c];
            }
        for (let j = 0; j < ny; j++)
            for (let i = 0; i < nx; i++) {
                const c = j * nx + i;
                if (kind[c] !== 0) {
                    dv[c] = 0;
                    continue;
                }
                const uE = i < nx - 1 ? u[c + 1] : u[c], uW = i > 0 ? u[c - 1] : u[c];
                const vS = j < ny - 1 ? v[c + nx] : v[c], vN = j > 0 ? v[c - nx] : v[c];
                dv[c] = 0.5 * (uE - uW + vS - vN);
            }
        p.fill(0);
        const om = 1.7;
        for (let it = 0; it < o.iters; it++)
            for (let par = 0; par < 2; par++)
                for (let j = 0; j < ny; j++)
                    for (let i = (j + par) & 1; i < nx; i += 2) {
                        const c = j * nx + i;
                        if (kind[c] !== 0)
                            continue;
                        let s = 0, m = 0;
                        if (i < nx - 1) {
                            const k = kind[c + 1];
                            if (k !== 1) {
                                s += k === 0 ? p[c + 1] : 0;
                                m++;
                            }
                        }
                        else
                            m++;
                        if (i > 0) {
                            const k = kind[c - 1];
                            if (k !== 1) {
                                s += k === 0 ? p[c - 1] : 0;
                                m++;
                            }
                        }
                        else
                            m++;
                        if (j < ny - 1) {
                            const k = kind[c + nx];
                            if (k !== 1) {
                                s += k === 0 ? p[c + nx] : 0;
                                m++;
                            }
                        }
                        else
                            m++;
                        if (j > 0) {
                            const k = kind[c - nx];
                            if (k !== 1) {
                                s += k === 0 ? p[c - nx] : 0;
                                m++;
                            }
                        }
                        else
                            m++;
                        if (!m)
                            continue;
                        p[c] += om * ((s - dv[c]) / m - p[c]);
                    }
        let peak = 0;
        for (let j = 0; j < ny; j++)
            for (let i = 0; i < nx; i++) {
                const c = j * nx + i;
                if (kind[c] !== 0)
                    continue;
                const pc = p[c];
                const pE = i < nx - 1 ? (kind[c + 1] === 1 ? pc : kind[c + 1] === 0 ? p[c + 1] : 0) : 0;
                const pW = i > 0 ? (kind[c - 1] === 1 ? pc : kind[c - 1] === 0 ? p[c - 1] : 0) : 0;
                const pS = j < ny - 1 ? (kind[c + nx] === 1 ? pc : kind[c + nx] === 0 ? p[c + nx] : 0) : 0;
                const pN = j > 0 ? (kind[c - nx] === 1 ? pc : kind[c - nx] === 0 ? p[c - nx] : 0) : 0;
                u[c] -= 0.5 * (pE - pW);
                v[c] -= 0.5 * (pS - pN);
                const sp = Math.abs(u[c]) + Math.abs(v[c]);
                if (sp > peak)
                    peak = sp;
            }
        for (let c = 0; c < n; c++)
            if (kind[c] === 1 || kind[c] === 3) {
                u[c] = wu[c];
                v[c] = wv[c];
            }
        this.peak = peak;
    }
}
