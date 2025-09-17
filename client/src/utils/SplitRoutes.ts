export const SplitRoute = (path:string)=> {

    return path
      .split('/')
      .filter(Boolean)
      .map(part => '/' + part);
  }