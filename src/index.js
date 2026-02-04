const modConfig = require("../config/mod.config.json");

class SptFikaModPmcScav {
    postDBLoad(container) {
        console.log("[Fika 2.4.8 PMC/SCAV] Мод загружен");
        
        // Принудительная регистрация валидатора
        this.forceRegisterValidator();
        
        // Повторная регистрация через 2 секунды
        setTimeout(() => {
            this.forceRegisterValidator();
        }, 2000);
    }

    forceRegisterValidator() {
        console.log("[Fika 2.4.8 PMC/SCAV] Принудительная регистрация");
        
        // Создаем супер-валидатор, который всегда разрешает подключение
        const superValidator = function(playerInfo, raidInfo) {
            console.log("[Fika 2.4.8 PMC/SCAV] СУПЕР-ВАЛИДАТОР: ВСЕГДА РАЗРЕШАЕМ");
            
            // ВСЕГДА возвращаем разрешение
            return {
                status: "ALLOWED",
                reason: "pmc_scav_coop_enabled",
                message: "PMC/SCAV кооператив разрешен"
            };
        };
        
        // Регистрируем валидатор через все возможные точки
        global.canJoinRaid = superValidator;
        global.FikaJoinValidator = superValidator;
        global.FikaPlayerValidator = superValidator;
        global.RaidJoinValidator = superValidator;
        global.CoopJoinValidator = superValidator;
        global.PMCSCAVJoinValidator = superValidator;
        
        // Прямое вмешательство в Fika
        if (global.FikaServerUtils) {
            global.FikaServerUtils.canJoinRaid = superValidator;
        }
        
        if (global.FikaBackend) {
            global.FikaBackend.canJoinRaid = superValidator;
        }
        
        console.log("[Fika 2.4.8 PMC/SCAV] Валидатор зарегистрирован");
    }
}

const mod = new SptFikaModPmcScav();

module.exports = {
    mod: mod,
    IPostDBLoadMod: true,
    postDBLoad: (container) => mod.postDBLoad(container)
};
