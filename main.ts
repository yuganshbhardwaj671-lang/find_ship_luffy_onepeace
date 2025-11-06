scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile0`, function (sprite, location) {
    game.gameOver(false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile1`, function (sprite, location) {
    game.gameOver(true)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.vy = -150
})
let mySprite: Sprite = null
scene.setBackgroundColor(9)
mySprite = sprites.create(img`
    . . . . . . . 2 2 2 . . . . . . 
    . . . . . . . 4 4 4 . . . . . . 
    . . . . . . 2 2 2 2 2 . . . . . 
    . . . . . . . f 4 f . . . . . . 
    . . . . . . . 4 4 4 . . . . . . 
    . . . . . 2 2 2 2 2 2 2 . . . . 
    . . . . . 2 2 4 4 4 2 2 2 . . . 
    . . . . 2 2 2 2 2 2 2 2 2 2 . . 
    . . . . 2 2 2 4 4 2 2 2 2 2 . . 
    . . . . 2 2 2 2 2 6 6 2 2 2 . . 
    . . . 2 2 2 2 4 4 6 6 2 2 2 . . 
    . . . . . . 8 8 8 8 6 2 2 . . . 
    . . . . . . 8 8 8 8 8 . . . . . 
    . . . . . . 8 4 8 8 8 . . . . . 
    . . . . . . 4 4 . 8 8 . . . . . 
    . . . . . . 4 4 . 4 4 . . . . . 
    `, SpriteKind.Player)
tiles.setCurrentTilemap(tilemap`level3`)
controller.moveSprite(mySprite, 100, 0)
mySprite.ay = 350
scene.cameraFollowSprite(mySprite)
