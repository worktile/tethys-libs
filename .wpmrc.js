module.exports = {
    allowBranch: ['master', 'release-*', 'release-auto-*'],
    bumpFiles: ['package.json'],
    packages: [
        {
            path: 'packages/auth',
            bumpFiles: ['package.json'],
            infile: 'CHANGELOG.md'
        },
        {
            path: 'packages/cache',
            bumpFiles: ['package.json'],
            infile: 'CHANGELOG.md'
        },
        {
            path: 'packages/components',
            bumpFiles: [
                'package.json',
                {
                    filename: 'version.ts',
                    type: 'code'
                }
            ],
            infile: 'CHANGELOG.md'
        }
    ],
    skip: {
        confirm: true
    },
    commitAll: true,
    hooks: {
        prepublish: 'pnpm build',
        postbump: 'git add .'
    }
};
