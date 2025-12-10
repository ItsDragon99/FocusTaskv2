const test = require('node:test');
const assert = require('node:assert');
const { translate } = require('./messages');

test('translates known messages only for Spanish', () => {
    assert.equal(translate('Task not found', 'es'), 'No se encontró la tarea');
    assert.equal(translate('Task not found', 'en'), 'Task not found');
    assert.equal(translate('Something new', 'es'), 'Something new');
});

test('translates messages built at runtime', () => {
    assert.equal(translate('Comment not found', 'es'), 'No se encontró el recurso');
    assert.equal(
        translate('The Free plan allows 3 projects, upgrade to Pro for more', 'es'),
        'El plan Free permite 3 proyectos, cámbiate a Pro para tener más'
    );
    assert.equal(
        translate('Email "a@b.c" already exists, Nickname "x" already exists. Please use different values.', 'es'),
        'Email "a@b.c" ya existe, Nickname "x" ya existe. Usa otro valor.'
    );
});
