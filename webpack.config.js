const path = require('path')
const TerserPlugin = require('minimizer-webpack-plugin')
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
    optimization: {
        minimize: isProduction,
        minimizer: isProduction ? [new TerserPlugin()] : []
    },
    plugins: [
        new WebpackNotifierPlugin({
            title: 'TemplateEditor',
            contentImage: path.join(__dirname, 'pencil.png'),
            alwaysNotify: true,
            excludeWarnings: true
        })
    ],
    devServer: {
        static: {
            directory: path.resolve(__dirname, './public')
        },
        port: Number(process.env.PORT) || 8000,
        hot: true,
        open: false
    }
}
