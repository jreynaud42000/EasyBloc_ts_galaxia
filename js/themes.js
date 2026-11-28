// themes.js (Galaxia) : thèmes Blockly repris d'EasyBloc micro:bit (un.js, commit 5a2868d) : clair, sombre,
// contraste élevé et saisons. window.workspace doit exister (app.js).
'use strict';
(function () {
const POLICE_BLOCS = { family: "Inter, 'Segoe UI', Arial, sans-serif", weight: '500' };
const THEME_SOMBRE_NORMAL = Blockly.Theme.defineTheme('sombreMicrobitV2', {
    base: Blockly.Themes.Classic,
    fontStyle: POLICE_BLOCS,
    componentStyles: {
        workspaceBackgroundColour: '#2a2c30',   // fonds de la version Arduino R4 v1.2.9 (nov. 2026)
        toolboxBackgroundColour: '#1a1b1c',
        toolboxForegroundColour: '#dddddd',
        flyoutBackgroundColour: '#35373c',
        flyoutForegroundColour: '#b5b8bf',
        flyoutOpacity: 1,
        scrollbarColour: '#5a5e66',
        insertionMarkerColour: '#ffffff',
        insertionMarkerOpacity: 0.3,
        cursorColour: '#ffffff'
    }
});
const THEME_SOMBRE_ELEVE = Blockly.Theme.defineTheme('sombreEleveMicrobitV2', {
    base: Blockly.Themes.Classic,
    fontStyle: POLICE_BLOCS,
    componentStyles: {
        workspaceBackgroundColour: '#000000',
        toolboxBackgroundColour: '#000000',
        toolboxForegroundColour: '#ffffff',
        flyoutBackgroundColour: '#000000',
        flyoutForegroundColour: '#ffffff',
        flyoutOpacity: 1,
        scrollbarColour: '#ffffff',
        insertionMarkerColour: '#ffffff',
        insertionMarkerOpacity: 0.5,
        cursorColour: '#ffffff'
    }
});
const THEME_CLAIR_ELEVE = Blockly.Theme.defineTheme('clairEleveMicrobitV2', {
    base: Blockly.Themes.Classic,
    fontStyle: POLICE_BLOCS,
    componentStyles: {
        workspaceBackgroundColour: '#ffffff',
        toolboxBackgroundColour: '#ffffff',
        toolboxForegroundColour: '#000000',
        flyoutBackgroundColour: '#ffffff',
        flyoutForegroundColour: '#000000',
        flyoutOpacity: 1,
        scrollbarColour: '#000000',
        insertionMarkerColour: '#000000',
        insertionMarkerOpacity: 0.3,
        cursorColour: '#000000'
    }
});

// « Clair normal » etait le theme Classic fourni par Blockly : un theme derive permet d'y fixer la police.
const THEME_CLAIR_NORMAL = Blockly.Theme.defineTheme('clairMicrobitV2', {
    base: Blockly.Themes.Classic,
    fontStyle: POLICE_BLOCS,
    componentStyles: {
        workspaceBackgroundColour: '#f9f9f9',   // fonds de la version Arduino R4 v1.2.9 (nov. 2026)
        toolboxBackgroundColour: '#1a1b1c',     // colonne de categories sombre meme en clair (version Arduino R4)
        toolboxForegroundColour: '#dddddd',
        flyoutBackgroundColour: '#d9d9d9',
        flyoutForegroundColour: '#555555',
        flyoutOpacity: 1
    }
});

// Themes de saison (menu Affichage > Saison, bandeau.js) : variantes du sombre en contraste normal.
const THEME_PRINTEMPS = Blockly.Theme.defineTheme('printempsMicrobitV2', {
    base: THEME_SOMBRE_NORMAL,
    fontStyle: POLICE_BLOCS,
    componentStyles: {
        workspaceBackgroundColour: '#0f1d15',
        toolboxBackgroundColour: '#0b1610',
        flyoutBackgroundColour: '#14261b',
        scrollbarColour: '#3d7a52'
    }
});
const THEME_ETE = Blockly.Theme.defineTheme('eteMicrobitV2', {
    base: THEME_SOMBRE_NORMAL,
    fontStyle: POLICE_BLOCS,
    componentStyles: {
        workspaceBackgroundColour: '#0a1d2b',
        toolboxBackgroundColour: '#071824',
        flyoutBackgroundColour: '#0d2738',
        scrollbarColour: '#2f7fae'
    }
});
const THEME_AUTOMNE = Blockly.Theme.defineTheme('automneMicrobitV2', {
    base: THEME_SOMBRE_NORMAL,
    fontStyle: POLICE_BLOCS,
    componentStyles: {
        workspaceBackgroundColour: '#1a1009',
        toolboxBackgroundColour: '#140c06',
        flyoutBackgroundColour: '#24160c',
        scrollbarColour: '#9a5a2a'
    }
});
const THEME_MICROBIT = Blockly.Theme.defineTheme('microbitMicrobitV2', {
    base: THEME_SOMBRE_NORMAL,
    fontStyle: POLICE_BLOCS,
    componentStyles: {
        workspaceBackgroundColour: '#0c141c',
        toolboxBackgroundColour: '#0a1118',
        flyoutBackgroundColour: '#111c27',
        scrollbarColour: '#3a6b8a'
    }
});
const THEME_METEO = Blockly.Theme.defineTheme('meteoMicrobitV2', {
    base: THEME_SOMBRE_NORMAL,
    fontStyle: POLICE_BLOCS,
    componentStyles: {
        workspaceBackgroundColour: '#0e151d',
        toolboxBackgroundColour: '#0a1017',
        flyoutBackgroundColour: '#142130',
        scrollbarColour: '#4a6a8a'
    }
});
const THEME_NOEL = Blockly.Theme.defineTheme('noelMicrobitV2', {
    base: THEME_SOMBRE_NORMAL,
    fontStyle: POLICE_BLOCS,
    componentStyles: {
        workspaceBackgroundColour: '#0d1b2a',
        toolboxBackgroundColour: '#08131f',
        flyoutBackgroundColour: '#13263a',
        scrollbarColour: '#4a6a8a'
    }
});

const THEME_SALON = Blockly.Theme.defineTheme('salonMicrobitV2', {   // salon Educatech Expo 2026 (bandeau.js)
    base: THEME_SOMBRE_NORMAL,
    fontStyle: POLICE_BLOCS,
    componentStyles: {
        workspaceBackgroundColour: '#12163a',
        toolboxBackgroundColour: '#0c1030',
        flyoutBackgroundColour: '#171c47',
        scrollbarColour: '#4b5bb0'
    }
});

function themeClairActif() {
    return document.documentElement.dataset.theme === 'light';
}
function contrasteEleveActif() {
    return document.documentElement.dataset.contrast === 'high';
}
function appliquerThemeBlockly() {
    const clair = themeClairActif(), eleve = contrasteEleveActif();
    const saison = { printemps: THEME_PRINTEMPS, ete: THEME_ETE, automne: THEME_AUTOMNE, noel: THEME_NOEL, microbit: THEME_MICROBIT,
                     meteo: THEME_METEO, salon: THEME_SALON }[document.documentElement.dataset.saison];
    const theme = clair
        ? (eleve ? THEME_CLAIR_ELEVE : THEME_CLAIR_NORMAL)
        // Sombre sans theme de saison : fonds de la version Arduino R4 (nov. 2026) ; la charte Educatech reste le theme « Salon ».
        : (eleve ? THEME_SOMBRE_ELEVE : (saison || THEME_SOMBRE_NORMAL));
    if (window.workspace.getTheme() !== theme) window.workspace.setTheme(theme);
}
new MutationObserver(appliquerThemeBlockly).observe(document.documentElement, { attributes: true, attributeFilter: ['data-saison'] });
window.appliquerThemeBlockly = appliquerThemeBlockly;
})();
