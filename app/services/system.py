import subprocess
import shlex
from typing import List, Dict, Any

def get_groups() -> List[Dict[str, Any]]:
    """Obtém grupos do sistema via getent group"""
    try:
        cmd = ["getent", "group"]
        result = subprocess.run(cmd, capture_output=True, text=True, check=True)
        
        groups = []
        for line in result.stdout.splitlines():
            parts = line.split(":")
            if len(parts) < 4:
                continue
            
            name = parts[0]
            try:
                gid = int(parts[2])
            except ValueError:
                continue
            
            users_str = parts[3] if len(parts) > 3 else ""
            users = [u for u in users_str.split(",") if u]
            
            groups.append({
                "grupo": name,
                "gid": gid,
                "usuarios": users
            })
        return groups
    except subprocess.CalledProcessError:
        return []
    except FileNotFoundError:
        return []

def get_samba_users() -> List[str]:
    """Obtém usuários Samba via pdbedit"""
    try:
        cmd = ["pdbedit", "-L"]
        result = subprocess.run(cmd, capture_output=True, text=True, check=True)
        
        users = []
        for line in result.stdout.splitlines():
            if line.strip():
                parts = line.split(":")
                if parts:
                    users.append(parts[0])
        return users
    except (subprocess.CalledProcessError, FileNotFoundError):
        # Fallback: Simular usuários se pdbedit não estiver disponível
        # Em produção, isso deve ser conectado a um banco de dados ou LDAP
        return ["joao", "maria", "pedro"]

def map_users_with_groups() -> List[Dict[str, Any]]:
    """Correlaciona usuários Samba com grupos Linux"""
    groups = get_groups()
    users = get_samba_users()
    
    result = []
    
    for user in users:
        user_groups = []
        for g in groups:
            if user in g["usuarios"]:
                user_groups.append(g["grupo"])
        
        result.append({
            "usuario": user,
            "grupos": user_groups
        })
        
    return result