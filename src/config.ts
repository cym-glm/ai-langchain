
export const config = {
    ollama: {
        // 这里的 host 是 Ollama 服务器的地址，默认是 http://localhost:11434
        host: 'http://localhost:11434',
        // 这里的 chatModel 是 Ollama 上已经安装好的模型名称，embedModel 是用于向量化的模型名称
        chatModel: 'qwen3.5:0.8b', // 'openai-gpt-3.5-turbo:latest', // 这里的模型名称要和 Ollama 上安装的模型名称一致
        // 这里的 chatModel 是 Ollama 上已经安装好的模型名称，embedModel 是用于向量化的模型名称
        embedModel: 'mxbai-embed-large:latest',
        // 这里的 temperature 是生成文本的随机程度，值越大生成的文本越随机，值越小生成的文本越确定
        temperature: 0.3,
    },
    langGraph: {
        // 这里的 model 是 LangGraph 内部使用的模型名称，默认是 'qwen3.5:0.8b'，可以根据需要修改
        model: 'qwen3.5:0.8b', // 这里的模型名称要和 Ollama 上安装的模型名称一致
        baseURL: 'http://localhost:11434/v1',
        apiKey: 'anystring', // Ollama 不需要真正的 apiKey，但 LangGraph 要求必须提供一个值
        temperature: 0.3,

    }
}