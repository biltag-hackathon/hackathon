#pragma once
#include <stdint.h>

// 128x64 SSD1306 ekran (TTGO / Heltec kartlarındaki küçük ekran). Ekran yoksa çağrılar bir şey yapmaz.
bool displayBegin(int sda, int scl, int rst);
bool displayReady();
void displayClear();
// Satır 0..7 (8 piksel), sütun piksel; scale 2 iki kat büyük yazar. Yalnız ASCII.
void displayText(int x, int line, const char* text, int scale = 1);
void displayBar(int x, int line, int width, float fraction);
void displayShow();
