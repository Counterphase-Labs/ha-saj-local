[en](../../en-gb/user/supported-equipment.md) | [de](../../de/user/supported-equipment.md) | [nl](../../nl/user/supported-equipment.md) | [fr](../../fr/user/supported-equipment.md) | zh | [es](../../es/user/supported-equipment.md) | [it](../../it/user/supported-equipment.md) | [pl](../../pl/user/supported-equipment.md) | [sv](../../sv/user/supported-equipment.md)

# 支持的设备

“支持的设备”页面列出 SAJ Local 支持的 SAJ 产品、每个型号可以配备的可选设备，以及尚不支持的内容。设置过程所做事项的完整列表见集成功能列表的 [设置与检测](../../../custom_components/saj_local/docs/features.md#setup-and-detection) 一节。

## 支持的型号

SAJ Local 根据逆变器上报的设备类型识别型号。任何其他设备类型都无法识别。

| 型号 | 识别依据 | SAJ Local 检测的可选设备 |
| --- | --- | --- |
| HS3，三相 | 设备类型 `0x1610`，三相 | 电池、电表 A、电表 B、充电桩、并机系统 |
| HS3-5K-S2，单相，两路光伏组串 | 设备类型 `0x1410`，单相 | 电池、电表 A、电表 B、充电桩、并机系统 |
| H2，单相，两路光伏组串 | 设备类型 `0x005a` | 电池、电表 A、电表 B、并机系统 |
| H2，单相，三路光伏组串 | 设备类型 `0x005b` | 电池、电表 A、电表 B、并机系统 |

使用中可以看到的型号差异：

- **相数：** 设备类型为 `0x1610` 的 HS3 有三相。HS3-5K-S2 只有一相，因此 HS3-5K-S2 没有 L2 和 L3 实体。参见[实体和前缀](entities-and-prefix.md#单相-hs3-的实体)。
- **充电桩：** 仅 HS3。H2 没有充电桩实体、充电桩时段，控制卡片上也没有充电桩部分。
- **电池包：** H2 最多有五个电池包的实体。HS3 有一个电池包的实体。参见[可选设备](optional-equipment.md)。
- **EMS：** 仅 HS3。参见[更改设置](changing-settings.md#ems)。
- **功率控制：** HS3 提供电池、电网和逆变器。H2 只提供电池。参见[功率控制](power-control.md)。

[可选设备](optional-equipment.md)说明检测的工作方式以及如何覆盖检测结果。[实体参考](entities/README.md)列出每个实体需要哪个型号和哪种设备。

## 尚不支持

- 自动检测只识别表中的四种设备类型。其他 SAJ 产品，例如 HS2、H1 和 AS1，无法识别。
- 其他 H2 变体，例如三相 H2，上报其他设备类型，无法自动识别。你可以手动选择型号，SAJ Local 随后会把该型号标记为未验证。读数可能有误，因为 SAJ Local 无法核对读数。参见[开始使用](getting-started.md#逆变器未被识别时)。
- 在型号未验证的系统上更改设置。读取可以进行，但每一次更改都会被拒绝。

## 不受支持的逆变器

当你为 SAJ Local 无法识别的设备类型手动选择型号时，该逆变器不受支持。SAJ Local 绝不会向这样的逆变器写入。

- 如果你开启“允许控制”，控制项会出现，但每个控制项都被锁定。
- 卡片和“允许控制”传感器的 `reason` 属性会说明该逆变器不受支持。
- 只要“允许控制”处于开启状态，就有一个修复问题保持打开。参见[设备故障和修复](faults-and-repairs.md#修复问题)。
- 当“允许控制”传感器为关时，无法添加功率控制计划。参见[功率控制](power-control.md#遵循计划)。
- 要请求支持，请在[问题跟踪器](https://github.com/Counterphase-Labs/ha-saj-local/issues)上提供设备类型和逆变器标签。参见[故障排查](troubleshooting.md#允许控制已开启但控制项已锁定)。

## 支持的依据

HS3 的支持已在一台设备类型为 `0x1610` 的真实 HS3 上手动验证。HS3-5K-S2 的支持依据一台设备的标签和读数，二者与 SAJ 应用一致。开发期间没有向 HS3-5K-S2 写入任何设置。H2 的支持依据 SAJ 协议文档和现场反馈，尚未在 H2 上手动验证。H2 上的设置写入和功率控制同样依据文档和现场反馈。
