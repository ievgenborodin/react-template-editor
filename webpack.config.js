const path = require('path')
const WebpackNotifierPlugin = require('webpack-notifier')

const isProduction = process.env.NODE_ENV === 'production'

module.exports = {
    mode: isProduction ? 'production' : 'development',
    entry: {
        app: './dev.js'
    },
    output: {
        path: path.resolve(__dirname, './public'),
        filename: '[name].js'
    },
    devtool: isProduction ? false : 'source-map',
    resolve: {
        extensions: ['.js', '.jsx']
    },
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: 'babel-loader'
            }
        ]
    },
    plugins: [
        new WebpackNotifierPlugin({
            title: 'TemplateEditor',
            contentImage: path.join(__dirname, 'pencil.png'),
            alwaysNotify: true,
            excludeWarnings: true
        })
    ]
}
