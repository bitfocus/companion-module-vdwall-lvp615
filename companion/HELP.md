# VDWall LVP615

Controls the LVP615 LED video processor over the network.

## Configuration

- **Address**: the IP address or hostname of the LVP615. The default for wired connections is 192.168.1.8.
- **Port**: the default for wired connections is 7.
- **Serial number**: the serial number set on the LVP615. 0 controls all devices.

## Actions

- **Input Switch**: switch to an input, with an optional fade. This only works while the LVP615 is in one-key direct switching mode.
- **Brightness Level**: 0 to 64 or 0 to 100, depending on the settings of the LVP615. The level changes in steps of 2.
- **Freeze**: freeze or unfreeze the picture.
