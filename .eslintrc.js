module.exports = {
    root: true,
    env: {
        node: true,
    },
    extends: [
        'plugin:vue/vue3-essential',
        '@vue/typescript/recommended',
    ],
    plugins: ["import"],
    parserOptions: {
        ecmaVersion: 2020,
    },
    settings: {
        "import/resolver": {
            typescript: {}
        },
    },
    rules: {
        'vue/multi-word-component-names': 'warn',
        'global-require': 0,
        'no-param-reassign': 0,
        'object-curly-newline': 0,
        'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
        'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
        'no-plusplus': 0,
        'func-names': 'off',
        'space-unary-ops': 0,
        'no-await-in-loop': 'off',
        'no-use-before-define': 'off',
        'no-continue': 'off',
        'no-unused-expressions': 'off',
        '@typescript-eslint/no-unused-expressions': 'error',
        '@typescript-eslint/no-var-requires': 0,
        'import/no-duplicates': 'off',
        'import/prefer-default-export': 'off',
        '@typescript-eslint/no-explicit-any': 'off',
        '@typescript-eslint/no-non-null-assertion': 'off',
        'no-shadow': 'off',
        '@typescript-eslint/no-shadow': ['error'],
        '@typescript-eslint/no-empty-function': 'off',
        'import/no-extraneous-dependencies': ['error', {devDependencies: true}],
        '@typescript-eslint/explicit-module-boundary-types': 'off',
        'import/extensions': [
            'error',
            'ignorePackages',
            {
                js: 'never',
                jsx: 'never',
                ts: 'never',
                tsx: 'never',
            },
        ],
    },
};
