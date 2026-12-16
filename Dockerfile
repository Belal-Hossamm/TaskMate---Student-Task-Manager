FROM node:24-alpine AS frontend-build
WORKDIR /src/frontend
COPY Frontend/package.json Frontend/package-lock.json ./
RUN npm ci
COPY Frontend/ ./
RUN npm run build

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY backend/TaskMate.Api/TaskMate.Api.csproj backend/TaskMate.Api/
RUN dotnet restore backend/TaskMate.Api/TaskMate.Api.csproj

COPY . .
COPY --from=frontend-build /src/backend/TaskMate.Api/wwwroot backend/TaskMate.Api/wwwroot
RUN dotnet publish backend/TaskMate.Api/TaskMate.Api.csproj \
    --configuration Release \
    --output /out \
    --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /out .
RUN mkdir -p /app/App_Data && chown -R $APP_UID:$APP_UID /app/App_Data
USER $APP_UID

ENV ASPNETCORE_HTTP_PORTS=8080
EXPOSE 8080
ENTRYPOINT ["dotnet", "TaskMate.Api.dll"]
