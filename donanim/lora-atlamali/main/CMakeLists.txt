idf_component_register(SRCS "main.cpp" "sx1278.cpp" "sha256.cpp" "ble.cpp" "display.cpp"
                       INCLUDE_DIRS "."
                       PRIV_REQUIRES esp_driver_spi esp_driver_i2c esp_driver_gpio esp_driver_uart esp_timer bt nvs_flash)
