#pragma once
#include <stddef.h>
#include <stdint.h>

// Nordic UART servisi (NUS) üzerinden telefonla konuşma. Telefon "DURUM" ya da "AL" yazar.
void bleBegin(const char* name);
bool bleConnected();
void bleSend(const uint8_t* data, size_t len);
// Telefondan gelen son komutu out'a yazar; komut yoksa false.
bool bleTakeCommand(char* out, size_t cap);
