import './LogoRain.css'

const COUNT = 34

// Scattered but always the same, so the rain never jumps when the form re-renders.
// Stepping by these two numbers spreads points evenly over an area, without clumps or rows.
const STEP_X = 0.7549
const STEP_Y = 0.5698

// near: 0 = far away (small, slow, faint), 1 = close (bigger, faster, darker)
const drops = Array.from({ length: COUNT }, (_, i) => {
    const near = ((i * 7) % 10) / 9
    const along = (i * STEP_X) % 1
    const down = (i * STEP_Y) % 1
    const seconds = 11 - near * 5
    return {
        '--x': `${(along * 100).toFixed(1)}%`,
        '--y': `${(down * 100).toFixed(1)}%`,
        '--size': `${Math.round(24 + near * 28)}px`,
        '--fade': (0.1 + near * 0.14).toFixed(2),
        '--tilt': `${((i * 47) % 50) - 25}deg`,
        '--time': `${seconds.toFixed(1)}s`,
        '--start': `${(-seconds * down).toFixed(2)}s`,   // already raining when the form opens
    }
})

// lots of little 88 logos falling behind the subscribe form
export const LogoRain = () => {
    return (
        <div className='rain' aria-hidden='true'>
            {drops.map((style, index) => (
                <div key={index} className='rain-drop' style={style}>
                    <img src='/logo-88.svg' alt='' />
                </div>
            ))}
        </div>
    )
}
