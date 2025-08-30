const FUNCTION_PLACEHOLDER = '[Function]';
const CIRCULAR_PLACEHOLDER = '[Circular Reference]';
const ERROR_PLACEHOLDER = '[Serialization Error]';

/**
 * Safely serialize data for storage, handling circular references and functions
 */
export function safeSerialize(data: any, seen: WeakSet<any> = new WeakSet()): any {
  if (data === null || data === undefined) {
    return data;
  }

  if (typeof data === 'function') {
    return FUNCTION_PLACEHOLDER;
  }

  if (data instanceof Error) {
    return serializeError(data);
  }

  if (typeof data !== 'object') {
    return data;
  }

  if (seen.has(data)) {
    return CIRCULAR_PLACEHOLDER;
  }

  seen.add(data);

  if (Array.isArray(data)) {
    return data.map(item => safeSerialize(item, seen));
  }

  return serializeObject(data, seen);
}

function serializeError(error: Error): Record<string, any> {
  return {
    name: error.name,
    message: error.message,
    stack: error.stack
  };
}

function serializeObject(obj: any, seen: WeakSet<any>): Record<string, any> {
  const result: any = {};
  
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      try {
        result[key] = safeSerialize(obj[key], seen);
      } catch (error) {
        result[key] = ERROR_PLACEHOLDER;
      }
    }
  }
  
  return result;
}
