/**
 * Geometry Dash (Blocks-friendly) — MakeCode Arcade 160x120
 * 
 * No custom kinds, no extensions, only built-in APIs => safe to convert to Blocks.
 */
/**
 * ---- Globals ----
 */
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (alive && onGround) {
        jump()
    }
})
// ---- Controls ----
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (!(alive)) {
        game.reset()
        return
    }
    if (onGround) {
        jump()
    }
})
function setRunnerOnGround () {
    runner.bottom = GROUND_Y
    runner.vy = 0
    onGround = true
}
// ---- Spikes (use SpriteKind.Enemy only) ----
function spawnSpike (x: number) {
    spike = sprites.create(img`
        . . . . 6 . . . . . 
        . . . . 6 6 . . . . 
        . . . 6 6 6 6 . . . 
        . . 6 6 6 6 6 6 . . 
        . 6 6 6 6 6 6 6 6 . 
        6 6 6 6 6 6 6 6 6 6 
        . . . . . . . . . . 
        . . . . . . . . . . 
        . . . . . . . . . . 
        . . . . . . . . . . 
        `, SpriteKind.Enemy)
    spike.setFlag(SpriteFlag.AutoDestroy, true)
    spike.setVelocity(0 - speed, 0)
    spike.bottom = GROUND_Y
    spike.left = x
}
function spawnGroup () {
    // Use randint for Blocks compatibility (instead of Math.random)
    r = randint(1, 100)
    spacing = 12
    if (r <= TRIPLE_SPIKE_CHANCE_PERCENT) {
        spawnSpike(170)
        spawnSpike(170 + spacing)
        spawnSpike(170 + spacing * 2)
    } else if (r <= TRIPLE_SPIKE_CHANCE_PERCENT + DOUBLE_SPIKE_CHANCE_PERCENT) {
        spawnSpike(170)
        spawnSpike(170 + spacing)
    } else {
        spawnSpike(170)
    }
}
function jump () {
    runner.vy = JUMP_VELOCITY
    onGround = false
    music.pewPew.play()
}
// ---- Collisions ----
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (p, e) {
    if (!(alive)) {
        return
    }
    alive = false
    e.destroy()
    p.sayText("Ouch!", 500)
    scene.cameraShake(4, 500)
    music.wawawawaa.play()
    p.startEffect(effects.disintegrate, 400)
    game.over(false, effects.melt)
})
let deco: Sprite = null
let spacing = 0
let r = 0
let spike: Sprite = null
let runner: Sprite = null
let alive = false
let onGround = false
let speed = 0
let GROUND_Y = 0
let TRIPLE_SPIKE_CHANCE_PERCENT = 0
let DOUBLE_SPIKE_CHANCE_PERCENT = 0
let JUMP_VELOCITY = 0
// ---- Config (use let, not const, for Blocks compatibility) ----
let GRAVITY = 500
JUMP_VELOCITY = -200
let START_SPEED = 45
let SPEED_RAMP = 1
let MIN_GAP_MS = 900
let MAX_GAP_MS = 1400
DOUBLE_SPIKE_CHANCE_PERCENT = 25
TRIPLE_SPIKE_CHANCE_PERCENT = 8
GROUND_Y = 100
let MAX_DIFFICULTY_SPEED = 110
speed = START_SPEED
onGround = true
alive = true
// ---- Background ----
scene.setBackgroundImage(img`
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    8888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888....
    8888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888....
    7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777....
    7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777....
    `)
// ---- Runner ----
runner = sprites.create(img`
    . . 2 2 2 2 2 2 2 2 2 2 . . 
    . 2 2 2 2 2 2 2 2 2 2 2 2 . 
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 
    2 2 2 2 9 9 2 2 9 9 2 2 2 2 
    2 2 2 2 9 9 2 2 9 9 2 2 2 2 
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 
    . 2 2 2 2 2 2 2 2 2 2 2 2 . 
    . . 2 2 2 2 2 2 2 2 2 2 . . 
    `, SpriteKind.Player)
runner.ay = GRAVITY
runner.x = 30
setRunnerOnGround()
// ---- Score over time ----
info.setScore(0)
// ---- Tiny start sound ----
music.baDing.play()
game.onUpdateInterval(randint(MIN_GAP_MS, MAX_GAP_MS), function () {
    if (!(alive)) {
        return
    }
    spawnGroup()
})
// ---- Ground collision + bounds ----
game.onUpdate(function () {
    if (!(alive)) {
        return
    }
    if (runner.bottom >= GROUND_Y) {
        setRunnerOnGround()
    } else {
        onGround = false
    }
    if (runner.top < 0) {
        runner.top = 0
    }
    if (runner.bottom > 120) {
        runner.bottom = 120
    }
})
// ---- Difficulty ramp ----
game.onUpdateInterval(5000, function () {
    if (!(alive)) {
        return
    }
    speed = Math.min(speed + SPEED_RAMP, MAX_DIFFICULTY_SPEED)
})
// ---- Simple parallax stars (use built-in kinds only) ----
game.onUpdateInterval(900, function () {
    if (!(alive)) {
        return
    }
    deco = sprites.create(image.create(16, 1), SpriteKind.Food)
    deco.image.fill(1)
    deco.setPosition(160, randint(8, 70))
    deco.setVelocity(-20, 0)
    deco.setFlag(SpriteFlag.AutoDestroy, true)
    deco.z = -5
})
game.onUpdateInterval(200, function () {
    if (alive) {
        info.changeScoreBy(1)
    }
})
